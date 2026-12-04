import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { CityId } from "../data/environment";

interface Props
{
    city: CityId;
    url: string;
    glow: number;
}

const landmarkPrefixes: Record<CityId, string[]> =
{
    florence:
    [
        "florence_cathedral_detailed_",
        "palazzo_vecchio_enhanced_v3_",
        "palazzo_medici_detailed_"
    ],
    rome:
    [
        "Monumento_san_pietro_1512_",
        "Monumento_palacios_vaticanos_",
        "Monumento_castel_sant_angelo_"
    ]
};

// Piezas que se quitan de la maqueta (three.js quita el punto del nombre: "Medici_chimenea_1.002").
// Florencia: una chimenea suelta fuera del tablero. Roma: dos árboles plantados sobre el pavimento junto al Tempietto.
const strayMeshes: Record<CityId, string[]> =
{
    florence: ["Medici_chimenea_1002"],
    rome: ["Arbol_09_copa", "Arbol_09_tronco", "Arbol_25_copa", "Arbol_25_tronco"]
};

// Piezas que se desplazan (x, y, z) para que no choquen con otras.
// El Castel Sant'Angelo invadía el arranque del Ponte Sant'Angelo: se corre a un lado, junto al puente.
// El puente quedaba por encima de las orillas, como flotando: se baja hasta apoyarse en los muros del río.
const monumentMoves: Record<CityId, { prefix: string; x?: number; y?: number; z?: number }[]> =
{
    florence: [],
    rome:
    [
        { prefix: "Monumento_castel_sant_angelo_", x: -4, z: -15 },
        { prefix: "Puente_", y: -1 }
    ]
};

// Restos sueltos alrededor del Panteón (fachadas sin muros, techos flotando y molduras sueltas).
// Se conserva el Panteón y el único edificio completo que tiene al lado.
const PANTHEON_PREFIX = "Monumento_PANTEON_";
const PANTHEON_FOOTPRINT = { minX: 35, maxX: 67, minZ: -40, maxZ: -8 };
const PANTHEON_NEIGHBOUR = { minX: 43.2, maxX: 50.3, maxY: 9.5, minZ: -49.1, maxZ: -42.2 };

function keepPantheonTriangle(x: number, y: number, z: number): boolean
{
    const f = PANTHEON_FOOTPRINT;
    if (x > f.minX && x < f.maxX && z > f.minZ && z < f.maxZ)
        return true;

    const n = PANTHEON_NEIGHBOUR;
    return x > n.minX && x < n.maxX && z > n.minZ && z < n.maxZ && y < n.maxY;
}

function trimPantheon(root: THREE.Object3D)
{
    root.updateMatrixWorld(true);
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();

    root.traverse((node) =>
    {
        if (!(node instanceof THREE.Mesh) || !node.name.startsWith(PANTHEON_PREFIX))
            return;

        // La geometría puede estar compartida con el modelo en caché: se trabaja sobre una copia.
        const geometry = (node.geometry as THREE.BufferGeometry).clone();
        const index = geometry.index;
        const position = geometry.getAttribute("position");
        if (!index)
            return;

        const kept: number[] = [];
        for (let i = 0; i < index.count; i += 3)
        {
            a.fromBufferAttribute(position, index.getX(i)).applyMatrix4(node.matrixWorld);
            b.fromBufferAttribute(position, index.getX(i + 1)).applyMatrix4(node.matrixWorld);
            c.fromBufferAttribute(position, index.getX(i + 2)).applyMatrix4(node.matrixWorld);
            if (keepPantheonTriangle((a.x + b.x + c.x) / 3, (a.y + b.y + c.y) / 3, (a.z + b.z + c.z) / 3))
                kept.push(index.getX(i), index.getX(i + 1), index.getX(i + 2));
        }

        geometry.setIndex(kept);
        geometry.computeBoundingBox();
        geometry.computeBoundingSphere();
        node.geometry = geometry;
    });
}

// Suelos que se superponen a la misma altura y parpadean (z-fighting). Se bajan un poco
// para que la plaza de encima se vea limpia; el césped del Tempietto queda debajo de las plazas vaticanas.
const groundOffsets: Record<CityId, Record<string, number>> =
{
    florence: {},
    rome:
    {
        Plaza_Tempietto003: -0.05,
        Plaza_Basilica_San_Pedro: -0.025
    }
};

// Las casas de Roma solo traen ventanas en la fachada delantera (z+). Se añaden en las otras
// tres caras, a la misma altura que las de la fachada, salvo donde la pared da contra otra casa.
const WINDOW_SIZE = { width: 1.15, height: 1.45, depth: 0.1 };
const WINDOW_SPACING = 3.5;
const NEIGHBOUR_GAP = 1.5;

function addSideWindows(root: THREE.Object3D)
{
    const windows = root.getObjectByName("Viviendas_Ventanas_Ciudad");
    if (!(windows instanceof THREE.Mesh))
        return;

    root.updateMatrixWorld(true);
    const houses: THREE.Box3[] = [];
    root.traverse((node) =>
    {
        if (node instanceof THREE.Mesh && /^Casa_\d+_Muros$/.test(node.name))
            houses.push(new THREE.Box3().setFromObject(node));
    });

    // Cada ventana original es una caja de 12 triángulos (36 índices).
    const geometry = windows.geometry as THREE.BufferGeometry;
    const index = geometry.index;
    const position = geometry.getAttribute("position");
    if (!index)
        return;

    const existing: THREE.Box3[] = [];
    const vertex = new THREE.Vector3();
    for (let start = 0; start + 36 <= index.count; start += 36)
    {
        const box = new THREE.Box3();
        for (let i = start; i < start + 36; i++)
            box.expandByPoint(vertex.fromBufferAttribute(position, index.getX(i)).applyMatrix4(windows.matrixWorld));
        existing.push(box);
    }

    const center = new THREE.Vector3();
    const parts: THREE.BufferGeometry[] = [];

    for (const house of houses)
    {
        const mine = existing.filter((box) =>
        {
            box.getCenter(center);
            return center.x > house.min.x - 0.3 && center.x < house.max.x + 0.3
                && center.z > house.min.z - 0.3 && center.z < house.max.z + 0.3;
        });
        const rows = [...new Set(mine.map((box) => Math.round(box.min.y * 100) / 100))];
        if (rows.length === 0)
            continue;

        const faces = [
            { axis: "z", side: -1 },
            { axis: "x", side: -1 },
            { axis: "x", side: 1 }
        ] as const;

        for (const { axis, side } of faces)
        {
            const wall = axis === "z" ? (side < 0 ? house.min.z : house.max.z) : (side < 0 ? house.min.x : house.max.x);

            // ¿Ya tiene ventanas esta cara?
            const covered = mine.some((box) => Math.abs((axis === "z" ? box.getCenter(center).z : box.getCenter(center).x) - wall) < 0.3);
            if (covered)
                continue;

            // ¿Pegada a otra casa?
            const blocked = houses.some((other) =>
            {
                if (other === house)
                    return false;
                if (axis === "z")
                    return other.max.x > house.min.x + 0.5 && other.min.x < house.max.x - 0.5
                        && (side < 0 ? house.min.z - other.max.z : other.min.z - house.max.z) >= -0.1
                        && (side < 0 ? house.min.z - other.max.z : other.min.z - house.max.z) < NEIGHBOUR_GAP;
                return other.max.z > house.min.z + 0.5 && other.min.z < house.max.z - 0.5
                    && (side < 0 ? house.min.x - other.max.x : other.min.x - house.max.x) >= -0.1
                    && (side < 0 ? house.min.x - other.max.x : other.min.x - house.max.x) < NEIGHBOUR_GAP;
            });
            if (blocked)
                continue;

            const width = axis === "z" ? house.max.x - house.min.x : house.max.z - house.min.z;
            const mid = axis === "z" ? (house.min.x + house.max.x) / 2 : (house.min.z + house.max.z) / 2;
            const columns = Math.max(1, Math.floor((width - 2) / WINDOW_SPACING));

            for (const y of rows)
            {
                for (let c = 0; c < columns; c++)
                {
                    const along = mid + (c - (columns - 1) / 2) * WINDOW_SPACING;
                    const out = wall + side * (WINDOW_SIZE.depth / 2 + 0.01);
                    const box = axis === "z"
                        ? new THREE.BoxGeometry(WINDOW_SIZE.width, WINDOW_SIZE.height, WINDOW_SIZE.depth)
                        : new THREE.BoxGeometry(WINDOW_SIZE.depth, WINDOW_SIZE.height, WINDOW_SIZE.width);
                    box.translate(axis === "z" ? along : out, y + WINDOW_SIZE.height / 2, axis === "z" ? out : along);
                    parts.push(box);
                }
            }
        }
    }

    if (parts.length === 0)
        return;

    const merged = mergeGeometries(parts);
    parts.forEach((part) => part.dispose());
    if (!merged)
        return;

    // Comparte el material con las ventanas originales, así también se encienden de noche.
    const extra = new THREE.Mesh(merged, windows.material);
    extra.name = "Viviendas_Ventanas_Laterales";
    extra.receiveShadow = true;
    root.add(extra);
}

function isWindow(name: string, city: CityId): boolean
{
    const lower = name.toLowerCase();

    if (city === "rome")
        return lower.includes("ventanas_ciudad") || (lower.includes("monumento_") && (lower.includes("_window") || lower.includes("_glass")));

    return lower.includes("florence_window") && !lower.includes("_trim") && !lower.includes("_shutter")
        || lower.includes("ventanasoscuras")
        || lower.includes("_glass") && (lower.includes("medici") || lower.includes("vecchio") || lower.includes("cathedral"));
}

function getLandmarkCenters(root: THREE.Object3D, city: CityId): THREE.Vector3[]
{
    const centers: THREE.Vector3[] = [];

    for (const prefix of landmarkPrefixes[city])
    {
        const box = new THREE.Box3();
        let found = false;

        root.traverse((node) =>
        {
            if (!node.name.startsWith(prefix))
                return;

            box.expandByObject(node);
            found = true;
        });

        if (!found || box.isEmpty())
            continue;

        const center = box.getCenter(new THREE.Vector3());
        center.y = box.min.y + 5;
        centers.push(center);
    }

    return centers;
}

export default function CityModel({ city, url, glow }: Props)
{
    const gltf = useGLTF(url);

    const { model, illuminatedMaterials, lampPositions } = useMemo(() =>
    {
        const model = gltf.scene.clone(true);
        const illuminatedMaterials: THREE.MeshStandardMaterial[] = [];

        for (const name of strayMeshes[city])
            model.getObjectByName(name)?.removeFromParent();

        for (const { prefix, x = 0, y = 0, z = 0 } of monumentMoves[city])
        {
            model.traverse((node) =>
            {
                if (node.name.startsWith(prefix))
                    node.position.add(new THREE.Vector3(x, y, z));
            });
        }

        if (city === "rome")
            trimPantheon(model);

        for (const [name, offset] of Object.entries(groundOffsets[city]))
        {
            const ground = model.getObjectByName(name);
            if (ground)
                ground.position.y += offset;
        }

        model.traverse((node) =>
        {
            if (!(node instanceof THREE.Mesh))
                return;

            const lower = node.name.toLowerCase();
            const decorative = lower.includes("window") || lower.includes("ventana")
                || lower.includes("glass") || lower.includes("water") || lower.includes("agua")
                || lower.includes("arno") || lower.includes("_trim")
                || lower.includes("_hilada") || lower.includes("tejado_cumbrera");
            node.castShadow = !decorative;
            node.receiveShadow = true;

            if (!isWindow(node.name, city))
                return;

            const originals = Array.isArray(node.material) ? node.material : [node.material];
            const replacements = originals.map((material) =>
            {
                if (!(material instanceof THREE.MeshStandardMaterial))
                    return material;

                const replacement = material.clone();
                replacement.emissive.set("#ffbe69");
                replacement.emissiveIntensity = 0;
                illuminatedMaterials.push(replacement);
                return replacement;
            });

            node.material = Array.isArray(node.material) ? replacements : replacements[0];
        });

        if (city === "rome")
            addSideWindows(model);

        model.updateMatrixWorld(true);
        const lampPositions = getLandmarkCenters(model, city);

        return { model, illuminatedMaterials, lampPositions };
    }, [gltf.scene, city]);

    useEffect(() =>
    {
        for (const material of illuminatedMaterials)
            material.emissiveIntensity = 1.9 * glow;
    }, [illuminatedMaterials, glow]);

    useEffect(() =>
    {
        return () =>
        {
            for (const material of illuminatedMaterials)
                material.dispose();
        };
    }, [illuminatedMaterials]);

    return (
        <group>
            <primitive object={model} />
            {lampPositions.map((position, index) =>
            (
                <pointLight
                    key={`${city}-${index}`}
                    position={[position.x, position.y + 8, position.z]}
                    color="#ffb66b"
                    intensity={glow * 19}
                    distance={42}
                    decay={2}
                />
            ))}
        </group>
    );
}

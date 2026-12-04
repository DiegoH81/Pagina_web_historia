import { useEffect, useRef, type ComponentRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { CityId } from "../data/environment";
import type { Landmark } from "../data/landmarks";

export interface CameraRequest
{
    landmark: Landmark | null;
    sequence: number;
}

interface Props
{
    city: CityId;
    request: CameraRequest;
    controls: RefObject<ComponentRef<typeof OrbitControls> | null>;
}

const home: Record<CityId, { position: THREE.Vector3; target: THREE.Vector3 }> =
{
    florence:
    {
        position: new THREE.Vector3(290, 205, 290),
        target: new THREE.Vector3(0, 3, -35)
    },
    rome:
    {
        position: new THREE.Vector3(330, 240, 325),
        target: new THREE.Vector3(0, 5, 0)
    }
};

const FLY_TO_LANDMARK = 1.8;
const FLY_TO_OVERVIEW = 3.2;

const FOCUS_HEIGHT = 0.45;
const DISTANCE_FACTOR = 1.45;

function easeInOutCubic(t: number)
{
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function LandmarkCamera({ city, request, controls }: Props)
{
    const { camera } = useThree();
    const flying = useRef(false);
    const flyTime = useRef(0);
    const desiredPosition = useRef(home[city].position.clone());
    const desiredTarget = useRef(home[city].target.clone());
    const startPosition = useRef(new THREE.Vector3());
    const startTarget = useRef(new THREE.Vector3());
    const duration = useRef(FLY_TO_LANDMARK);

    useEffect(() =>
    {
        const orbit = controls.current;

        if (!orbit)
            return;

        function stopFlight()
        {
            flying.current = false;
        }

        orbit.addEventListener("start", stopFlight);

        return () => orbit.removeEventListener("start", stopFlight);
    }, [controls]);

    useEffect(() =>
    {
        const target = request.landmark
            ? new THREE.Vector3(request.landmark.point[0], request.landmark.point[1] * FOCUS_HEIGHT, request.landmark.point[2])
            : home[city].target.clone();
        desiredTarget.current.copy(target);

        if (request.landmark)
        {
            const previousTarget = controls.current?.target ?? home[city].target;
            const direction = camera.position.clone().sub(previousTarget);

            if (direction.lengthSq() < 0.01)
                direction.set(1, 0.8, 1);

            direction.normalize();
            direction.y = Math.max(0.32, direction.y);
            direction.normalize();
            desiredPosition.current.copy(target).addScaledVector(direction, request.landmark.distance * DISTANCE_FACTOR);
        }
        else
        {
            desiredPosition.current.copy(home[city].position);
        }

        startPosition.current.copy(camera.position);
        startTarget.current.copy(controls.current?.target ?? home[city].target);
        duration.current = request.landmark ? FLY_TO_LANDMARK : FLY_TO_OVERVIEW;
        flyTime.current = 0;
        flying.current = true;
    }, [camera, city, request, controls]);

    useFrame((_, delta) =>
    {
        if (!controls.current || !flying.current)
            return;

        flyTime.current += Math.min(delta, 0.08);
        const progress = Math.min(1, flyTime.current / duration.current);
        const eased = easeInOutCubic(progress);
        camera.position.lerpVectors(startPosition.current, desiredPosition.current, eased);
        controls.current.target.lerpVectors(startTarget.current, desiredTarget.current, eased);
        controls.current.update();

        if (progress >= 1)
            flying.current = false;
    });

    return null;
}

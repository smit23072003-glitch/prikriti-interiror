'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { LOOK_CURVE, POS_CURVE, progressToU } from './constants';
import { walkthrough } from '@/lib/walkthrough';

const tmpPos = new THREE.Vector3();
const tmpLook = new THREE.Vector3();

export default function CameraRig() {
  const camera = useThree((s) => s.camera);
  const curPos = useRef(new THREE.Vector3());
  const curLook = useRef(new THREE.Vector3());
  const init = useRef(false);

  useFrame((state, delta) => {
    const u = progressToU(walkthrough.progress);
    POS_CURVE.getPoint(u, tmpPos);
    LOOK_CURVE.getPoint(u, tmpLook);

    if (!walkthrough.reducedMotion) {
      const t = state.clock.elapsedTime;
      // a gentle hand-held drift, far below the threshold of motion sickness
      tmpPos.x += Math.sin(t * 0.31) * 0.035;
      tmpPos.y += Math.sin(t * 0.47) * 0.022;
      tmpLook.x += Math.sin(t * 0.26) * 0.07;
      tmpLook.y += Math.cos(t * 0.19) * 0.05;
    }

    if (!init.current) {
      curPos.current.copy(tmpPos);
      curLook.current.copy(tmpLook);
      init.current = true;
    }

    const k = 1 - Math.pow(0.0008, Math.min(delta, 0.1));
    curPos.current.lerp(tmpPos, k);
    curLook.current.lerp(tmpLook, k);

    camera.position.copy(curPos.current);
    camera.lookAt(curLook.current);
    if (!walkthrough.reducedMotion) {
      camera.rotation.z += Math.sin(state.clock.elapsedTime * 0.17) * 0.005;
    }
  });

  return null;
}

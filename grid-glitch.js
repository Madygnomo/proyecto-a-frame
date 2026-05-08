AFRAME.registerShader('grid-glitch', {
  schema: {
    color: {type: 'color', is: 'uniform', default: 'blue'},
    time: {type: 'time', is: 'uniform'}
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    precision mediump float;
    varying vec2 vUv;
    uniform vec3 color;
    uniform float time;
    void main() {
      // Efecto de rejilla y distorsión simple
      float scanline = sin(vUv.y * 100.0 + time / 100.0) * 0.1;
      float grid = sin(vUv.x * 20.0) * sin(vUv.y * 20.0);
      vec3 finalColor = color + vec3(scanline) + vec3(grid * 0.1);
      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
});
// "Ensinar" ao TypeScript o que significa o sufixo ?react. para imagens svg, permitindo que sejam importadas como componentes React. Isso é útil para usar SVGs diretamente no JSX, como se fossem componentes React, o que facilita a manipulação de suas propriedades e estilos.

/// <reference types="vite/client" />

declare module '*.svg?react' {
  import React = require('react');
  const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}
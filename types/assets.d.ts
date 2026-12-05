// Declaraciones de tipos para assets estáticos (imágenes, tipografías).
// Metro/webpack resuelven estos imports en tiempo de compilación.

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.jpeg' {
  const src: string;
  export default src;
}

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.webp' {
  const src: string;
  export default src;
}

declare module '*.gif' {
  const src: string;
  export default src;
}

declare module '*.ttf' {
  const src: number;
  export default src;
}

/// <reference types="nativewind/types" />

// Metro compiles CSS imports; TypeScript 6 wants a declaration for the side-effect import.
declare module "*.css";

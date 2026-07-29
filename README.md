# Mutant Detector 🧬

Aplicación Angular que detecta si un humano es mutante basándose en su secuencia de ADN.

## ¿Cómo funciona?

Un humano es mutante si su ADN contiene **más de una secuencia de 4 letras iguales** de forma horizontal, vertical u oblicua.

## Ejecución local

```bash
npm install
npm start
```

La app quedará disponible en `http://localhost:4200`

## Build de producción

```bash
npm run build
```

## Ejemplo de ADN mutante

```
ATGCGA
CAGTGC
TTATGT
AGAAGG
CCCCTA
TCACTG
```

`isMutant(dna)` → `true`

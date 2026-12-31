# Eines gràfiques de la representació lineal

A collection of digital tools and resources for linear drawing and graphic representation, focused on technical drawing, descriptive geometry and architectural graphics.

**Obre l'aplicació: <https://albertsamper.github.io/Graphic-Drawing-Resources/>**

Cinc eines interactives per aprendre i ensenyar geometria descriptiva i dibuix tècnic, en català i castellà:

| Eina | Contingut |
|---|---|
| **Axonometria** | ternes d'eixos, axonometries superiors i inferiors, figures a partir de les vistes |
| **Dièdric** | canvis de pla, girs, seccions, poliedres, interseccions i desenvolupaments |
| **Cobertes** | pendents, intervals, limateses, aiguafons i careners, pas a pas |
| **Perspectiva cònica** | perspectiva frontal i angulada de volums arquitectònics |
| **Ombres** | ombres en axonometria i en dièdric |

Cada eina té lliçons pas a pas amb model 3D i un generador d'exercicis que exporta l'enunciat i la solució en PDF. La portada inclou, a més, «Dissenya un examen», que combina exercicis de totes les eines.

Creat per **Albert Samper**, Professor Titular d'Universitat, Escola Tècnica Superior d'Arquitectura, Universitat Rovira i Virgili.

## Com es genera la web

Cal Windows amb PowerShell 5.1, que ja ve instal·lat. No hi ha cap altra dependència.

```powershell
powershell -ExecutionPolicy Bypass -File construeix.ps1
```

El resultat queda a la carpeta `dist`:

- `index.html` i una pàgina per eina: la web completa
- `Representacio_lineal_tot_en_un.html`: tot en un sol fitxer, per obrir-lo sense servidor
- `Representacio_lineal.zip`: la web comprimida
- `eines/`: cada eina per separat, per penjar-la a Moodle

## Organització del codi

```
construeix.ps1     munta els HTML a partir de src
config.json        adreça del servei de registre (buida per defecte)
registre/          servei opcional de registre (Google Apps Script)
src/
  portada/         portada, disseny d'exàmens i formulari de registre
  axonometria/     cada eina té el seu index.html, estils.css,
  diedric/         castella.json (traducció) i la carpeta js
  cobertes/
  perspectiva/
  ombres/
  comu/            idioma, versió per a mòbil, imatges i peces compartides
```

- Els fitxers de `js/` són trossos d'un mateix programa i s'uneixen per ordre: no funcionen per separat.
- El text original és en català. `castella.json` té una entrada per a cada text: si canvies un text en català, canvia també la clau de la seva traducció.
- Als fitxers hi ha ordres com `{{@text cobertes/js/00_base.js}}`, que `construeix.ps1` substitueix pel contingut del fitxer.
- No editis `dist`: es torna a crear cada vegada.

## Registre d'ús (opcional)

La portada té un formulari per declarar l'ús de l'aplicació. Si `registre_url` és buit, el formulari genera un PDF per enviar-lo per correu. Per rebre'ls automàticament, publica `registre/Codi_registre.gs` com a aplicació web de Google Apps Script i posa'n l'adreça a `config.local.json`, que té el mateix format que `config.json` i no es puja al repositori.

## Llicència

Codi amb llicència MIT: consulta el fitxer [LICENSE](LICENSE). El logotip de la Universitat Rovira i Virgili és de la universitat i no queda inclòs en aquesta llicència.

---

## En castellano

**Abre la aplicación: <https://albertsamper.github.io/Graphic-Drawing-Resources/?lang=es>**

Cinco herramientas interactivas (axonometría, diédrico, cubiertas, perspectiva cónica y sombras) para aprender y enseñar geometría descriptiva y dibujo técnico, en catalán y castellano. Para generar la web, ejecuta `construeix.ps1` en Windows: el resultado queda en la carpeta `dist`.

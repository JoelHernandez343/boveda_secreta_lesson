import fs from "fs";
import { execSync } from "child_process";
import chalk from "chalk";
import ora from "ora";
import chalkAnimation from "chalk-animation";
import figlet from "figlet";

// Función auxiliar para crear pausas dramáticas y cascada visual
const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function ejecutarMision() {
  console.clear();

  // Generar el título principal con Figlet (fuente 'Slant' se ve genial)
  try {
    const tituloIntro = figlet.textSync("Bóveda\nSecreta", {
      font: "Slant",
      horizontalLayout: "default",
      verticalLayout: "default",
      width: 80,
      whitespaceBreak: true,
    });
    console.log(chalk.blue.bold(tituloIntro));
  } catch (err) {
    // Fallback si figlet falla
    console.log(chalk.blue.bold("\n--- BOVEDA SECRETA ---\n"));
  }

  console.log(chalk.cyan("========================================="));
  console.log(chalk.bgBlue.white.bold("       CONSOLA DE ACCESO CENTRAL       "));
  console.log(chalk.cyan("=========================================\n"));

  // Animación de carga inicial breve
  const spinner = ora(chalk.gray("Conectando...")).start();
  await esperar(1200);
  spinner.stop();

  console.log(chalk.gray("Iniciando escaneo de requisitos...\n"));
  await esperar(1000);

  // --- LISTA DE VERIFICACIÓN PROGRESIVA ---

  // PASO 1: Carpeta credenciales
  if (!fs.existsSync("./credenciales")) {
    console.log(chalk.red('✖ Paso 1: Carpeta "credenciales"'));
    console.log(chalk.yellow("\n💡 PISTA DEL SISTEMA:"));
    console.log(chalk.white("   Usa el comando para crear carpetas y crea una llamada ") + chalk.cyan("credenciales") + chalk.white("."));
    console.log(chalk.gray("   Luego, vuelve a intentarlo con: node boveda.js\n"));
    process.exit();
  }
  console.log(chalk.green('✔ Paso 1: Carpeta "credenciales" encontrada.'));
  await esperar(300);

  // PASO 2: Archivo tarjeta.txt
  const rutaTarjeta = "./credenciales/tarjeta.txt";
  if (!fs.existsSync(rutaTarjeta)) {
    console.log(chalk.red('✖ Paso 2: Archivo "tarjeta.txt" en credenciales'));
    console.log(chalk.yellow("\n💡 PISTA DEL SISTEMA:"));
    console.log(
      chalk.white("   Usa el comando ") +
        chalk.cyan("touch") +
        chalk.white(" para crear el archivo ") +
        chalk.cyan("credenciales/tarjeta.txt") +
        chalk.white("."),
    );
    process.exit();
  }
  console.log(chalk.green('✔ Paso 2: Archivo "tarjeta.txt" detectado.'));
  await esperar(1000);

  // PASO 3: Contenido de tarjeta.txt
  const contenidoTarjeta = fs.readFileSync(rutaTarjeta, "utf-8").trim();
  if (contenidoTarjeta === "") {
    console.log(chalk.red("✖ Paso 3: Configurar banda magnética de la tarjeta"));
    console.log(chalk.yellow("\n💡 PISTA DEL SISTEMA (Tienes 2 opciones):"));
    console.log(chalk.white("   Opción A (Terminal): Inyecta texto usando ") + chalk.cyan('echo "12345" > credenciales/tarjeta.txt'));
    console.log(
      chalk.white("   Opción B (Editor): Escribe ") +
        chalk.cyan("code credenciales/tarjeta.txt") +
        chalk.white(" para abrirlo en VS Code, escribe algo, guarda (Cmd+S) y cierra."),
    );
    console.log(chalk.gray("\n   Después de usar alguna de las opciones, ejecuta de nuevo: node boveda.js\n"));
    process.exit();
  }
  console.log(chalk.green("✔ Paso 3: Banda magnética configurada."));
  await esperar(1000);

  // Obtener nombre del usuario real
  let usuarioEsperado = "Agente";

  try {
    usuarioEsperado = execSync("whoami", { encoding: "utf-8" }).trim();
  } catch (err) {
    usuarioEsperado = "Hacker";
  }

  // PASO 4: Archivo identificacion.txt DENTRO de credenciales
  const rutaId = "./credenciales/identificacion.txt";
  if (!fs.existsSync(rutaId)) {
    console.log(chalk.red('✖ Paso 4: Archivo "identificacion.txt" en credenciales'));
    console.log(chalk.yellow("\n💡 PISTA DEL SISTEMA:"));
    console.log(
      chalk.white("   Crea el archivo ") +
        chalk.cyan("identificacion.txt") +
        chalk.white(" dentro de tu carpeta ") +
        chalk.cyan("credenciales") +
        chalk.white("."),
    );
    process.exit();
  }
  console.log(chalk.green('✔ Paso 4: Documento "identificacion.txt" detectado.'));
  await esperar(300);

  // PASO 5: Contenido de identificacion.txt (Firma, con opción de VS Code)
  const contenidoId = fs.readFileSync(rutaId, "utf-8").trim();
  if (contenidoId === "") {
    console.log(chalk.red("✖ Paso 5: Firmar la identificación"));
    console.log(chalk.yellow("\n💡 PISTA MÁGICA (Tienes 2 opciones):"));
    console.log(
      chalk.white("   Opción A (Terminal): Guarda tu usuario directamente usando ") + chalk.cyan("whoami > credenciales/identificacion.txt"),
    );
    console.log(
      chalk.white("   Opción B (Editor): Ejecuta ") +
        chalk.cyan("code credenciales/identificacion.txt") +
        chalk.white(", escribe tu nombre de agente (") +
        chalk.green(usuarioEsperado) +
        chalk.white("), guarda y cierra.\n"),
    );
    process.exit();
  } else if (!contenidoId.toLowerCase().includes(usuarioEsperado.toLowerCase())) {
    console.log(chalk.red(`✖ Paso 5: Impostor detectado. El nombre no coincide con ${usuarioEsperado}.`));
    console.log(chalk.yellow("\n💡 PISTA:"));
    console.log(chalk.white("   Asegúrate de inyectar o escribir el usuario correcto en el archivo.\n"));
    process.exit();
  }
  console.log(chalk.green(`✔ Paso 5: Identidad confirmada (${usuarioEsperado}).`));
  await esperar(1000);

  // --- ¡VICTORIA! ---
  console.log("\n" + chalk.yellow("Validando credenciales finales..."));
  await esperar(1200);
  console.clear();

  try {
    const tituloVictoria = figlet.textSync("ACCESO CONCEDIDO", {
      font: "Standard",
      horizontalLayout: "default",
      verticalLayout: "default",
    });
    const animacion = chalkAnimation.rainbow("\n" + tituloVictoria + "\n");
    await esperar(4000);
    animacion.stop();
  } catch (err) {
    console.log(chalk.green.bold("\n🔓 ¡ACCESO CONCEDIDO A LA BÓVEDA SECRETA! 🔓\n"));
    await esperar(2000);
  }

  console.log(chalk.bgGreen.black(" Misión Completada  "));
  console.log(chalk.white("\nHas dominado el uso de archivos, carpetas, redirección y el editor en la terminal.\n"));

  // --- LA FRASE SECRETA ---
  console.log(chalk.yellow("========================================="));
  console.log(chalk.yellow("🔓   FRASE SECRETA DESBLOQUEADA   🔓"));
  console.log(chalk.magenta.bold.italic('      "Kirby le gana a Link"      '));
  console.log(chalk.yellow("=========================================\n"));

  console.log(chalk.cyan.bold("Misión Final: ") + chalk.white("Abre todo el proyecto en tu editor escribiendo ") + chalk.bgWhite.black(" code . "));
  console.log("\n");
}

// Iniciar el programa
ejecutarMision();

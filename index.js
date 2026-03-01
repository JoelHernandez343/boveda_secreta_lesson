import fs from "fs";
import { execSync } from "child_process";
import chalk from "chalk";
import ora from "ora";
import chalkAnimation from "chalk-animation";

// Función auxiliar para crear pausas dramáticas
const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function ejecutarMision() {
  console.clear();
  console.log();
  // Animación de carga inicial
  const spinner = ora("Conectando con el servidor central de la Bóveda...").start();
  await esperar(1500);
  spinner.stop(); // Detenemos el spinner para imprimir la lista limpia

  console.log(chalk.cyan("\n========================================="));
  console.log(chalk.bgBlue.white.bold("   SISTEMA DE SEGURIDAD: BÓVEDA SECRETA  "));
  console.log(chalk.cyan("=========================================\n"));

  console.log(chalk.gray("Iniciando escaneo de requisitos...\n"));
  await esperar(800);

  // PASO 1: Carpeta credenciales
  if (!fs.existsSync("./credenciales")) {
    console.log(chalk.red('✖ Paso 1: Carpeta "credenciales"'));
    console.log(chalk.yellow("\n💡 PISTA DEL SISTEMA:"));
    console.log(chalk.white("   Utiliza el comando para crear carpetas y crea una llamada ") + chalk.cyan("credenciales") + chalk.white("."));
    console.log(chalk.gray("   Luego, vuelve a intentar conectarte con: node boveda.js\n"));
    process.exit();
  }
  console.log(chalk.green('✔ Paso 1: Carpeta "credenciales" encontrada.'));
  await esperar(1000); // Pequeña pausa para efecto visual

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
    console.log(chalk.red("✖ Paso 3: Configurar la banda magnética de la tarjeta"));
    console.log(chalk.yellow("\n💡 PISTA DEL SISTEMA:"));
    console.log(
      chalk.white("   Inyecta un código en la tarjeta usando ") +
        chalk.cyan("echo") +
        chalk.white(" y el símbolo ") +
        chalk.cyan(">") +
        chalk.white("."),
    );
    console.log(chalk.gray('   Ejemplo: echo "12345" > credenciales/tarjeta.txt\n'));
    process.exit();
  }
  console.log(chalk.green("✔ Paso 3: Banda magnética de la tarjeta configurada."));
  await esperar(1000);

  // Obtener nombre del usuario real para validar el paso 5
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
  await esperar(1000);

  // PASO 5: Contenido de identificacion.txt
  const contenidoId = fs.readFileSync(rutaId, "utf-8").trim();
  if (contenidoId === "") {
    console.log(chalk.red("✖ Paso 5: Firmar la identificación"));
    console.log(chalk.yellow("\n💡 PISTA MÁGICA:"));
    console.log(chalk.white("   Guarda el resultado de un comando en tu archivo para firmarlo con tu nombre de usuario."));
    console.log(chalk.gray("   Intenta esto: whoami > credenciales/identificacion.txt\n"));
    process.exit();
  } else if (!contenidoId.toLowerCase().includes(usuarioEsperado.toLowerCase())) {
    console.log(chalk.red(`✖ Paso 5: Impostor detectado. El nombre no coincide con ${usuarioEsperado}.`));
    console.log(chalk.yellow("\n💡 PISTA:"));
    console.log(chalk.white("   Asegúrate de inyectar el usuario correcto en el archivo.\n"));
    process.exit();
  }
  console.log(chalk.green(`✔ Paso 5: Identidad confirmada (${usuarioEsperado}).`));
  await esperar(1000);

  // ¡VICTORIA!
  console.log("\n" + chalk.yellow("Desbloqueando la bóveda..."));
  await esperar(1500);
  console.clear();

  // Animación de texto que cambia de colores
  const animacion = chalkAnimation.rainbow("\n🔓 ¡ACCESO CONCEDIDO A LA BÓVEDA SECRETA! 🔓\n");

  await esperar(3000); // Dejamos que la animación corra unos segundos
  animacion.stop(); // Detenemos la animación para poder imprimir lo siguiente

  console.log(chalk.bgGreen.black("\n Misión Completada "));
  console.log(chalk.white("Has dominado la creación de archivos, carpetas y la redirección de flujos en la terminal."));
  console.log(chalk.cyan.bold("\nSiguiente misión: ") + chalk.white("Abre tu editor de código escribiendo ") + chalk.bgWhite.black(" code . "));
  console.log("\n");
}

// Iniciar el programa
ejecutarMision();

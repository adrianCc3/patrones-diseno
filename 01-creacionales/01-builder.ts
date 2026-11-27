/**
 * ! Patrón Builder:
 * Es un patrón de diseño creacional que nos permite construir objetos complejos
 * paso a paso.
 *
 * El patrón nos permite producir distintos tipos y representaciones
 * de un objeto empleando el mismo código de construcción.
 *
 * * Es útil cuando necesitamos construir un objeto complejo con muchas partes
 * * y queremos que el proceso de construcción sea independiente de las partes
 * * que lo componen.
 *
 * https://refactoring.guru/es/design-patterns/builder
 */

import { COLORS } from "../helpers/colors.ts";
//clase Computer que indica la configuración basica de una computadora

class computer {
    public cpu: string = 'cpu . not define';
    public ram: string = 'ram - not define';
    public storage: string = 'storage - not define';
    public gpu?: string;

    displayConfiguration() {
    console.log(`Configuracion de la computadora
        CPU: ${this.cpu}
        RAM: ${this.ram}
        Almacenamiento: ${this.storage}
        GPU: ${this.gpu}
    `);
    }
}


class ComputerBuilder {
    private computer: computer;

    constructor() {
        this.computer = new computer();
    }

    setCPU(cpu: string): ComputerBuilder {
        this.computer.cpu = cpu;
        return this;
    }

    setRAM(ram: string): ComputerBuilder {
        this.computer.ram = ram;
        return this;
    }

    setSTORAGE(storage: string): ComputerBuilder {
        this.computer.storage = storage;
        return this;
    }

    setGPU(gpu: string): ComputerBuilder {
        this.computer.gpu = gpu;
        return this;
    }

    build() {
        return this.computer;
    }
}

function main() {
    const basicComputer = new ComputerBuilder()
    .setCPU('Intel Core 2 Duo')
    .setRAM('4GB')
    .setSTORAGE('256GB')
    .build()
    /*
    hasta aqui basicComputer es una insancia de ComputerBuilder pero necesitamos
    que se instancie de Computer. Entonces llamamos a builder.build()
    */
   console.log('%cComputadora Basica: ', COLORS.blue);
   basicComputer.displayConfiguration();
}
    //la nueva computadora.
    const gamingComputer = new ComputerBuilder()
    .setCPU('Intel I9')
    .setRAM('16GB')
    .setSTORAGE('1TB SSD')
    .setGPU('Nvidia TRX 4070')
    .build();
    console.log('%cComputadora basica:',COLORS.cyan);
    gamingComputer.displayConfiguration()

main();
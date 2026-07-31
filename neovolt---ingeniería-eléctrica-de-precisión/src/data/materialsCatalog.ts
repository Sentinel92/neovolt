import { BudgetItem } from "../types";

export interface CatalogCategory {
  categoryName: string;
  items: Omit<BudgetItem, "id">[];
}

export const MATERIALS_CATALOG: CatalogCategory[] = [
  {
    categoryName: "EQUIPOS DE PROTECCIÓN PERSONAL Y SEGURIDAD (EPP ELÉCTRICO NORMA SEC)",
    items: [
      {
        name: "Guantes Dieléctricos 500V Clase 00 Aislados EN 60903",
        price: 32990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "par",
        skuCode: "EPP-1001"
      },
      {
        name: "Guantes Dieléctricos 1000V Clase 0 Aislados EN 60903",
        price: 38990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "par",
        skuCode: "EPP-1002"
      },
      {
        name: "Guantes Dieléctricos 7500V Clase 1 Aislados EN 60903",
        price: 54990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "par",
        skuCode: "EPP-1003"
      },
      {
        name: "Sobreguantes de Cuero / Cabritilla para Protección Mecánica de Guante Dieléctrico",
        price: 12990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "par",
        skuCode: "EPP-1004"
      },
      {
        name: "Guantes Multiflex Poliuretano Antideslizante Montaje Eléctrico (Pack 3 Pares)",
        price: 4990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "pack",
        skuCode: "EPP-1005"
      },
      {
        name: "Guantes Nitrilo Anticorte Nivel 5 Trabajo con Bandeja y Canalizaciones",
        price: 7990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "par",
        skuCode: "EPP-1006"
      },
      {
        name: "Gafas / Lentes de Seguridad Policarbonato UV Antiempañante Transparente",
        price: 3490,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "unid",
        skuCode: "EPP-2001"
      },
      {
        name: "Gafas de Seguridad Oscuras Policarbonato Antirrayadura UV400 Trabajo Exterior",
        price: 3990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "unid",
        skuCode: "EPP-2002"
      },
      {
        name: "Careta / Pantalla Facial Dieléctrica Protección Anti-Arco Eléctrico Arc Flash 12 cal/cm²",
        price: 48990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "unid",
        skuCode: "EPP-2003"
      },
      {
        name: "Casco de Seguridad Dieléctrico Clase E (20.000V) Tipo I Con Barboquejo 4 Puntos",
        price: 14990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "unid",
        skuCode: "EPP-3001"
      },
      {
        name: "Calzado / Zapato de Seguridad Dieléctrico Cuero Cemento Puntera Composite Anti-Impacto",
        price: 42990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "par",
        skuCode: "EPP-3002"
      },
      {
        name: "Arnés de Seguridad Dieléctrico 4 Argollas Aislado Trabajo en Altura + Cabo Amortiguador",
        price: 59990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "unid",
        skuCode: "EPP-4001"
      },
      {
        name: "Estrobo / Cabo de Vida Dieléctrico Doble Con Amortiguador de Impacto",
        price: 28990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "unid",
        skuCode: "EPP-4002"
      },
      {
        name: "Mameluco / Overol Ignífugo NFPA 2112 Protection Anti-Arco Eléctrico 8 cal/cm²",
        price: 38990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "unid",
        skuCode: "EPP-4003"
      },
      {
        name: "Chaleco Reflectante Alta Visibilidad Naranjo/Amarillo Tipo Geólogo Con Bolsillos",
        price: 6990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "unid",
        skuCode: "EPP-4004"
      },
      {
        name: "Kit de Bloqueo y Etiquetado LOTO (2 Candados Dieléctricos + Pinza Multiplicadora + Tarjetas)",
        price: 29990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "kit",
        skuCode: "EPP-5001"
      },
      {
        name: "Cinta de Demarcación Peligro Eléctrico RIESGO ELÉCTRICO (Rollo 100m)",
        price: 4990,
        category: "EPP Y SEGURIDAD",
        quantity: 1,
        unit: "rollo",
        skuCode: "EPP-5002"
      }
    ]
  },
  {
    categoryName: "FIJACIONES, TORNILLERÍA, TARUGOS Y HERRAJES (CONCRETO, VOLCANITA, METAL)",
    items: [
      {
        name: "Tarugo Plástico Tradicional 6mm para Concreto/Ladrillo (Pack 100u)",
        price: 1990,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "FIJ-1006"
      },
      {
        name: "Tarugo Plástico Tradicional 8mm para Concreto/Ladrillo (Pack 100u)",
        price: 2890,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "FIJ-1008"
      },
      {
        name: "Tarugo Plástico Tradicional 10mm para Concreto Heavy Duty (Pack 50u)",
        price: 3490,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "FIJ-1010"
      },
      {
        name: "Tarugo Plástico Tradicional 12mm para Concreto/Anclaje (Pack 25u)",
        price: 3890,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "FIJ-1012"
      },
      {
        name: "Tarugo Mariposa Nylon 3/8\" para Volcanita y Tabiquería (Pack 25u)",
        price: 3290,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "FIJ-2001"
      },
      {
        name: "Tarugo Autoperforante Nylon para Volcanita Con Tornillo (Pack 50u)",
        price: 4490,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "FIJ-2002"
      },
      {
        name: "Tarugo Autoperforante Metálico Zamak para Volcanita Con Tornillo (Pack 50u)",
        price: 6990,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "FIJ-2003"
      },
      {
        name: "Tarugo Expansión Metálico con Perno Hollow Wall Anchor M4x38 para Volcanita (Pack 20u)",
        price: 4990,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "FIJ-2004"
      },
      {
        name: "Anclaje Químico Epóxico Cartucho 300ml para Hormigón y Ladrillo Hueco",
        price: 14990,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "FIJ-3001"
      },
      {
        name: "Anclaje Mecánico Macho de Expansión 3/8\" x 3\" para Estructura Metálica (Pack 10u)",
        price: 5990,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "FIJ-3002"
      },
      {
        name: "Tornillo Autorroscante Cabeza Lenteja 3/4\" Zincado (Pack 100u)",
        price: 2490,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "TOR-1001"
      },
      {
        name: "Tornillo Volcanita / Drywall 6x1\" Punta Fina (Pack 100u)",
        price: 1890,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "TOR-1002"
      },
      {
        name: "Tornillo Rosca Madera / Cabeza Lenteja 1-1/2\" (Pack 100u)",
        price: 2890,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "TOR-1003"
      },
      {
        name: "Tornillo Autoperforante Rosca Lata / Metal 8x1/2\" Punta Broca (Pack 100u)",
        price: 2690,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "TOR-1004"
      },
      {
        name: "Perno Hexagonal Galvanizado M6 x 20mm Con Tuerca (Pack 50u)",
        price: 3490,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "PER-1006"
      },
      {
        name: "Perno Hexagonal Galvanizado M8 x 30mm Con Tuerca (Pack 50u)",
        price: 4990,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "PER-1008"
      },
      {
        name: "Perno Hexagonal Galvanizado M10 x 40mm Con Tuerca (Pack 25u)",
        price: 5490,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "PER-1010"
      },
      {
        name: "Perno de Expansión Anker Bolt 3/8\" x 3\" para Hormigón (Pack 10u)",
        price: 6490,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "PER-2001"
      },
      {
        name: "Tirafondo Hexagonal para Concreto y Madera 5/16\" x 2\" Zincado (Pack 25u)",
        price: 3990,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "PER-2002"
      },
      {
        name: "Espárrago / Varilla Roscada Continua Galvanizada M6 x 1 Metro",
        price: 1890,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "tira",
        skuCode: "VAR-1006"
      },
      {
        name: "Espárrago / Varilla Roscada Continua Galvanizada M8 x 1 Metro",
        price: 2490,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "tira",
        skuCode: "VAR-1008"
      },
      {
        name: "Espárrago / Varilla Roscada Continua Galvanizada M10 x 1 Metro",
        price: 3490,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "tira",
        skuCode: "VAR-1010"
      },
      {
        name: "Golilla Plana Galvanizada M6 / M8 / M10 (Pack 100u)",
        price: 1490,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "GOL-1001"
      },
      {
        name: "Golilla de Presión Grover M6 / M8 / M10 (Pack 100u)",
        price: 1890,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "GOL-1002"
      },
      {
        name: "Tuerca Hexagonal Galvanizada M6 / M8 / M10 (Pack 100u)",
        price: 1990,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "TUE-1001"
      },
      {
        name: "Tuerca Con Freno de Nylon Seguridad M6 / M8 / M10 (Pack 50u)",
        price: 2990,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "TUE-1002"
      },
      {
        name: "Tuerca Resorte / Tuerca Riel Unistrut M8 / M10 Con Resorte Galvanizada (Pack 10u)",
        price: 3890,
        category: "FIJACIONES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "TUE-2001"
      }
    ]
  },
  {
    categoryName: "PROTECCIONES, MÓDULOS DIN Y TABLEROS HASTA 72 MÓDULOS (BTICINO / SCHNEIDER / LEGRAND)",
    items: [
      {
        name: "Disyuntor Monofásico Bticino 1x6A 6kA Curva C (DIN)",
        price: 5990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-1001"
      },
      {
        name: "Disyuntor Monofásico Bticino 1x10A 6kA Curva C (DIN)",
        price: 5990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-1002"
      },
      {
        name: "Disyuntor Monofásico Bticino 1x16A 6kA Curva C (DIN)",
        price: 5990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-1003"
      },
      {
        name: "Disyuntor Monofásico Bticino 1x20A 6kA Curva C (DIN)",
        price: 6490,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-1004"
      },
      {
        name: "Disyuntor Monofásico Bticino 1x25A 6kA Curva C (DIN)",
        price: 6990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-1005"
      },
      {
        name: "Disyuntor Monofásico Bticino 1x32A 6kA Curva C (DIN)",
        price: 7490,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-1006"
      },
      {
        name: "Disyuntor Bipolar Bticino 2x16A 6kA Curva C (DIN)",
        price: 12990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-1007"
      },
      {
        name: "Disyuntor Bipolar Bticino 2x25A 6kA Curva C (DIN)",
        price: 13990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-1008"
      },
      {
        name: "Disyuntor Bipolar Bticino 2x40A 6kA Curva C (DIN)",
        price: 16990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-1009"
      },
      {
        name: "Disyuntor Trifásico Schneider 3x16A 6kA Curva C (DIN)",
        price: 22990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-2001"
      },
      {
        name: "Disyuntor Trifásico Schneider 3x25A 6kA Curva C (DIN)",
        price: 24990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-2002"
      },
      {
        name: "Disyuntor Trifásico Schneider 3x40A 6kA Curva C (DIN)",
        price: 29990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-2003"
      },
      {
        name: "Disyuntor Trifásico Schneider 3x63A 10kA Curva C (DIN)",
        price: 45990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-2004"
      },
      {
        name: "Interruptor Caja Moldeada Industrial 3x100A 25kA Termomagnético",
        price: 129990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-2005"
      },
      {
        name: "Interruptor Diferencial Bticino 2x25A 30mA Clase AC",
        price: 19990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-3001"
      },
      {
        name: "Interruptor Diferencial Bticino 2x40A 30mA Clase AC",
        price: 22990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-3002"
      },
      {
        name: "Interruptor Diferencial Superinmunizado 2x40A 30mA Clase A / F (Cargas Digitales)",
        price: 38990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-3003"
      },
      {
        name: "Interruptor Diferencial Trifásico Schneider 4x40A 30mA Clase AC",
        price: 48990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-3004"
      },
      {
        name: "Protector de Sobretensión DPS Monofásico 275V 20kA (Tipo 2)",
        price: 24990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-4001"
      },
      {
        name: "Protector de Sobretensión DPS Trifásico 400V 40kA (Tipo 2 Con Cartucho Recambiable)",
        price: 59990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-4002"
      },
      {
        name: "Protector Digital Voltmétrico Ajustable Sobretensión/Subtensión 63A Con Display",
        price: 18990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-4003"
      },
      {
        name: "Contactor Modular DIN 25A 220V 2NA Schneider",
        price: 14990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-5001"
      },
      {
        name: "Contactor Modular DIN 40A 220V 4NA Schneider",
        price: 28990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-5002"
      },
      {
        name: "Interruptor Horario Programable Digital DIN 220V Con Reserva 100 hrs",
        price: 22990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "PRO-5003"
      },
      {
        name: "Tablero Eléctrico Embutido 8 Módulos IP40 Fumé",
        price: 12990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-1008"
      },
      {
        name: "Tablero Eléctrico Embutido 12 Módulos IP40 Fumé",
        price: 18990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-1012"
      },
      {
        name: "Tablero Eléctrico Embutido 18 Módulos IP40 Fumé",
        price: 24990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-1018"
      },
      {
        name: "Tablero Eléctrico Embutido 24 Módulos IP40 Fumé (2 Filas)",
        price: 29990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-1024"
      },
      {
        name: "Tablero Eléctrico Embutido 36 Módulos IP40 Fumé (2 Filas de 18)",
        price: 42990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-1036"
      },
      {
        name: "Tablero Eléctrico Embutido 48 Módulos IP40 Fumé (4 Filas de 12)",
        price: 58990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-1048"
      },
      {
        name: "Tablero Eléctrico Sobrepuesto Estanco 36 Módulos IP65 Cierre Hermético",
        price: 49990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-2036"
      },
      {
        name: "Tablero Eléctrico Sobrepuesto Estanco 54 Módulos IP65 (3 Filas de 18)",
        price: 78990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-2054"
      },
      {
        name: "Tablero Eléctrico Sobrepuesto Estanco 72 Módulos IP65 (4 Filas de 18)",
        price: 109990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-2072"
      },
      {
        name: "Gabinete Metálico Estanco Autosoportado 600x400x200mm IP65 Con Chapa de Seguridad",
        price: 89990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-3060"
      },
      {
        name: "Gabinete Metálico Estanco Autosoportado 800x600x250mm IP65 Con Placa de Montaje",
        price: 139990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-3080"
      },
      {
        name: "Barra Distribuidora Tetrapolar Modulada 125A para Tablero DIN",
        price: 18990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-4001"
      },
      {
        name: "Repartidor Modular Monofásico Con Aislador de Resina 100A",
        price: 9990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-4002"
      },
      {
        name: "Tablero de Faena Portátil Estanco IP65 Con 4 Enchufes Industriales + Protección RCD",
        price: 119990,
        category: "PROTECCIONES",
        quantity: 1,
        unit: "unid",
        skuCode: "TAB-5001"
      }
    ]
  },
  {
    categoryName: "CONDUCTORES Y CABLES EVA LIBRE DE HALÓGENOS H07Z1-K (HASTA 25 MM² - RIC N°03)",
    items: [
      {
        name: "Cable EVA 1.5mm² Rojo Libre Halógenos H07Z1-K (Metro)",
        price: 450,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1015R"
      },
      {
        name: "Cable EVA 1.5mm² Azul Libre Halógenos H07Z1-K (Metro)",
        price: 450,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1015A"
      },
      {
        name: "Cable EVA 1.5mm² Blanco Libre Halógenos H07Z1-K (Metro)",
        price: 450,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1015B"
      },
      {
        name: "Cable EVA 1.5mm² Verde Tierra PE (Metro)",
        price: 450,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1015V"
      },
      {
        name: "Rollo Cable EVA 1.5mm² Rojo 100 Metros",
        price: 39990,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "rollo",
        skuCode: "CAB-1015RR"
      },
      {
        name: "Rollo Cable EVA 1.5mm² Azul 100 Metros",
        price: 39990,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "rollo",
        skuCode: "CAB-1015RA"
      },
      {
        name: "Rollo Cable EVA 1.5mm² Verde Tierra 100 Metros",
        price: 39990,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "rollo",
        skuCode: "CAB-1015RV"
      },
      {
        name: "Cable EVA 2.5mm² Rojo Libre Halógenos H07Z1-K (Metro)",
        price: 690,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1025R"
      },
      {
        name: "Cable EVA 2.5mm² Azul Libre Halógenos H07Z1-K (Metro)",
        price: 690,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1025A"
      },
      {
        name: "Cable EVA 2.5mm² Blanco Libre Halógenos (Metro)",
        price: 690,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1025B"
      },
      {
        name: "Cable EVA 2.5mm² Verde Tierra PE (Metro)",
        price: 690,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1025V"
      },
      {
        name: "Rollo Cable EVA 2.5mm² Rojo 100 Metros",
        price: 62990,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "rollo",
        skuCode: "CAB-1025RR"
      },
      {
        name: "Rollo Cable EVA 2.5mm² Azul 100 Metros",
        price: 62990,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "rollo",
        skuCode: "CAB-1025RA"
      },
      {
        name: "Rollo Cable EVA 2.5mm² Verde Tierra 100 Metros",
        price: 62990,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "rollo",
        skuCode: "CAB-1025RV"
      },
      {
        name: "Cable EVA 4.0mm² Rojo/Negro/Azul Libre Halógenos (Metro)",
        price: 1150,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1040"
      },
      {
        name: "Cable EVA 4.0mm² Verde Tierra PE (Metro)",
        price: 1150,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1040V"
      },
      {
        name: "Rollo Cable EVA 4.0mm² Rojo/Azul 100 Metros",
        price: 99990,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "rollo",
        skuCode: "CAB-1040R"
      },
      {
        name: "Cable EVA 6.0mm² Rojo/Negro/Azul Libre Halógenos (Metro)",
        price: 1850,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1060"
      },
      {
        name: "Cable EVA 6.0mm² Verde Tierra PE (Metro)",
        price: 1850,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1060V"
      },
      {
        name: "Cable EVA 10.0mm² Cobre Alimentador General (Metro)",
        price: 2950,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1100"
      },
      {
        name: "Cable EVA 10.0mm² Verde Tierra Principal SPT (Metro)",
        price: 2950,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1100V"
      },
      {
        name: "Cable EVA 16.0mm² Cobre Alimentador Principal Monofásico/Trifásico (Metro)",
        price: 4690,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1160"
      },
      {
        name: "Cable EVA 16.0mm² Verde Tierra Principal PE (Metro)",
        price: 4690,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1160V"
      },
      {
        name: "Cable EVA 25.0mm² Cobre Alimentador Industrial / Subestación (Metro)",
        price: 7490,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1250"
      },
      {
        name: "Cable EVA 25.0mm² Verde Tierra Protección PE (Metro)",
        price: 7490,
        category: "CONDUCTORES EVA",
        quantity: 1,
        unit: "metro",
        skuCode: "CAB-1250V"
      }
    ]
  },
  {
    categoryName: "CABLES MULTICONDUCTOR, SUBTERRÁNEOS Y FUERZA HASTA 25 MM² (RV-K / THHN / NYA / CONCÉNTRICO)",
    items: [
      {
        name: "Cable Multiconductor RV-K 3x1.5mm² Flex Cobre 1kV (Metro)",
        price: 1690,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-2015"
      },
      {
        name: "Cable Multiconductor RV-K 3x2.5mm² Flex Cobre 1kV (Metro)",
        price: 2290,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-2025"
      },
      {
        name: "Cable Multiconductor RV-K 3x4.0mm² Flex Cobre 1kV (Metro)",
        price: 3490,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-2040"
      },
      {
        name: "Cable Multiconductor RV-K 3x6.0mm² Flex Cobre 1kV (Metro)",
        price: 4890,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-2060"
      },
      {
        name: "Cable Multiconductor RV-K 4x6.0mm² Trifásico Cobre 1kV (Metro)",
        price: 5890,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-2064"
      },
      {
        name: "Cable Multiconductor RV-K 5x6.0mm² Trifásico + Neutro + Tierra (Metro)",
        price: 6990,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-2065"
      },
      {
        name: "Cable Multiconductor RV-K 4x10.0mm² Cobre 1kV (Metro)",
        price: 8990,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-2104"
      },
      {
        name: "Cable Multiconductor RV-K 4x16.0mm² Cobre 1kV (Metro)",
        price: 13990,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-2164"
      },
      {
        name: "Cable Multiconductor RV-K 4x25.0mm² Cobre 1kV Alimentador Pesado (Metro)",
        price: 21990,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-2254"
      },
      {
        name: "Cable Subterráneo Concéntrico Cobre 2x4.0mm² Acometida Monofásica (Metro)",
        price: 2890,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-3040"
      },
      {
        name: "Cable Subterráneo Concéntrico Cobre 2x6.0mm² Acometida Monofásica (Metro)",
        price: 3990,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-3060"
      },
      {
        name: "Cable THHN/THWN-2 2.5mm² Aislamiento Térmico PVC/Nylon (Metro)",
        price: 720,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-4025"
      },
      {
        name: "Cable NYA 2.5mm² Conductor Cobre Rígido Aislado PVC (Metro)",
        price: 580,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-5025"
      },
      {
        name: "Cable Manguera Superflex 3x2.5mm² Neopreno Industrial (Metro)",
        price: 1990,
        category: "CABLES MULTICONDUCTOR",
        quantity: 1,
        unit: "metro",
        skuCode: "MUL-6001"
      }
    ]
  },
  {
    categoryName: "CANALIZACIÓN METÁLICA EMT, CAG & FITTINGS GALVANIZADOS",
    items: [
      {
        name: "Tubo Conduit Metálico EMT 1/2\" x 3m (Galvanizado)",
        price: 4990,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "tira",
        skuCode: "EMT-1001"
      },
      {
        name: "Tubo Conduit Metálico EMT 3/4\" x 3m (Galvanizado)",
        price: 6890,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "tira",
        skuCode: "EMT-1002"
      },
      {
        name: "Tubo Conduit Metálico EMT 1\" x 3m (Galvanizado)",
        price: 9990,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "tira",
        skuCode: "EMT-1003"
      },
      {
        name: "Tubo Conduit Metálico EMT 1-1/2\" x 3m (Galvanizado Heavy)",
        price: 15990,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "tira",
        skuCode: "EMT-1004"
      },
      {
        name: "Tubo Conduit Metálico EMT 2\" x 3m (Galvanizado Heavy)",
        price: 22990,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "tira",
        skuCode: "EMT-1005"
      },
      {
        name: "Curva Conduit EMT 1/2\" 90° Acero Galvanizado",
        price: 1490,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-2001"
      },
      {
        name: "Curva Conduit EMT 3/4\" 90° Acero Galvanizado",
        price: 1990,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-2002"
      },
      {
        name: "Curva Conduit EMT 1\" 90° Acero Galvanizado",
        price: 2990,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-2003"
      },
      {
        name: "Copla Unión EMT 1/2\" Con Tornillo Opresor",
        price: 690,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-3001"
      },
      {
        name: "Copla Unión EMT 3/4\" Con Tornillo Opresor",
        price: 890,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-3002"
      },
      {
        name: "Copla Unión EMT 1\" Con Tornillo Opresor",
        price: 1290,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-3003"
      },
      {
        name: "Conector EMT 1/2\" Con Hilo + Tuerca para Caja",
        price: 790,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-4001"
      },
      {
        name: "Conector EMT 3/4\" Con Hilo + Tuerca para Caja",
        price: 990,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-4002"
      },
      {
        name: "Conector EMT 1\" Con Hilo + Tuerca para Caja",
        price: 1490,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-4003"
      },
      {
        name: "Caja Chub Rectangular Metálica Galvanizada 4\"x2\"",
        price: 1890,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-5001"
      },
      {
        name: "Caja Chub Octogonal Metálica Galvanizada 4\"x4\"",
        price: 2290,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-5002"
      },
      {
        name: "Caja Metálica Cuadrada 4\"x4\" Galvanizada Con Knockouts",
        price: 2490,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-5003"
      },
      {
        name: "Caja Condulet de Aluminio Tipo C / T / LB 3/4\" Con Tapa y Empaquetadura IP65",
        price: 5890,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-5004"
      },
      {
        name: "Riel Unicanal / Strut Galvanizado Perforado 41x41mm x 3m",
        price: 12990,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "tira",
        skuCode: "EMT-6001"
      },
      {
        name: "Abrazadera Caddy / Cacho EMT 1/2\" (Pack 10u)",
        price: 1990,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "pack",
        skuCode: "EMT-7001"
      },
      {
        name: "Abrazadera Caddy / Cacho EMT 3/4\" (Pack 10u)",
        price: 2490,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "pack",
        skuCode: "EMT-7002"
      },
      {
        name: "Abrazadera Tipo Ancla Unicanal 3/4\" Con Perno Opresor",
        price: 690,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-7003"
      },
      {
        name: "Prensaestopas de Bronce Niquelado IP68 PG16 / PG21 para Gabinete",
        price: 3890,
        category: "CANALIZACIÓN METÁLICA EMT",
        quantity: 1,
        unit: "unid",
        skuCode: "EMT-8001"
      }
    ]
  },
  {
    categoryName: "TUBERÍAS PVC CONDUIT, CORRUGADO FLEXIBLE Y CANALETAS RANURADAS",
    items: [
      {
        name: "Tubo PVC Conduit 20mm x 3m (Gris Rígido Autoextinguible)",
        price: 1890,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "PVC-1020"
      },
      {
        name: "Tubo PVC Conduit 25mm x 3m (Gris Rígido Autoextinguible)",
        price: 2490,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "PVC-1025"
      },
      {
        name: "Tubo PVC Conduit 32mm x 3m (Gris Rígido Autoextinguible)",
        price: 3890,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "PVC-1032"
      },
      {
        name: "Tubo PVC Conduit 40mm x 3m (Gris Rígido Heavy Duty)",
        price: 5890,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "PVC-1040"
      },
      {
        name: "Tubo PVC Conduit 50mm x 3m (Gris Rígido Heavy Duty)",
        price: 7990,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "PVC-1050"
      },
      {
        name: "Curva PVC Conduit 20mm 90°",
        price: 450,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "unid",
        skuCode: "PVC-2020"
      },
      {
        name: "Curva PVC Conduit 25mm 90°",
        price: 650,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "unid",
        skuCode: "PVC-2025"
      },
      {
        name: "Copla Unión PVC Conduit 20mm",
        price: 250,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "unid",
        skuCode: "PVC-3020"
      },
      {
        name: "Copla Unión PVC Conduit 25mm",
        price: 350,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "unid",
        skuCode: "PVC-3025"
      },
      {
        name: "Tubo Flexible PVC Corrugado 20mm (Rollo 25m Libre de Halógenos)",
        price: 11990,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "rollo",
        skuCode: "PVC-4020"
      },
      {
        name: "Tubo Flexible PVC Corrugado 25mm (Rollo 25m Libre de Halógenos)",
        price: 14990,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "rollo",
        skuCode: "PVC-4025"
      },
      {
        name: "Tubo Flexible PVC Corrugado Reforzado 32mm (Rollo 25m)",
        price: 21990,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "rollo",
        skuCode: "PVC-4032"
      },
      {
        name: "Canaleta PVC Ranurada 25x25mm SEC para Tablero (Tira 2m)",
        price: 2290,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "CAN-1025"
      },
      {
        name: "Canaleta PVC Ranurada 40x40mm SEC para Tablero (Tira 2m)",
        price: 2890,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "CAN-1040"
      },
      {
        name: "Canaleta PVC Ranurada 60x40mm SEC para Tablero (Tira 2m)",
        price: 3890,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "CAN-1060"
      },
      {
        name: "Canaleta PVC DLP Con Adhesivo 20x10mm (Tira 2m)",
        price: 1590,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "CAN-2020"
      },
      {
        name: "Canaleta PVC DLP Con Tabique Separador 40x25mm (Tira 2m)",
        price: 3490,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "CAN-2040"
      },
      {
        name: "Canaleta PVC DLP Portamecanismos 100x50mm Bticino (Tira 2m)",
        price: 11990,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "CAN-2100"
      },
      {
        name: "Bandeja Portacables Acero Galvanizado Perforada 100x50mm x 3m",
        price: 18990,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "BAN-1001"
      },
      {
        name: "Bandeja Portacables Acero Galvanizado Perforada 200x50mm x 3m",
        price: 28990,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "tira",
        skuCode: "BAN-1002"
      },
      {
        name: "Caja Chuqui PVC Embutida Bticino Rectangular 4\"x2\"",
        price: 890,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "unid",
        skuCode: "CAJ-1001"
      },
      {
        name: "Caja de Paso PVC 100x100x50mm IP65 Hermética Con Conos",
        price: 2890,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "unid",
        skuCode: "CAJ-2001"
      },
      {
        name: "Caja de Paso PVC 150x150x80mm IP65 Hermética Con Conos",
        price: 4290,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "unid",
        skuCode: "CAJ-2002"
      },
      {
        name: "Caja de Paso PVC 200x200x100mm IP65 Hermética Con Tornillos de Bronce",
        price: 6890,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "unid",
        skuCode: "CAJ-2003"
      },
      {
        name: "Caja de Paso PVC 300x200x120mm IP65 Hermética Industrial",
        price: 12990,
        category: "TUBERÍA Y CANALIZACIÓN",
        quantity: 1,
        unit: "unid",
        skuCode: "CAJ-2004"
      }
    ]
  },
  {
    categoryName: "MÓDULOS, ARTEFACTOS, ENCHUFES Y TOMAS INDUSTRIALES (BTICINO / SCHNEIDER / LEGRAND)",
    items: [
      {
        name: "Placa Armada Enchufe Triple Hembra 10A Bticino Matix",
        price: 5290,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-1001"
      },
      {
        name: "Placa Armada Enchufe Doble Hembra 10A/16A Bticino Matix Redondo",
        price: 4490,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-1002"
      },
      {
        name: "Placa Armada Enchufe Monofásico Simple 10A Bticino Matix",
        price: 2890,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-1003"
      },
      {
        name: "Placa Armada Enchufe Monofásico Schuko 16A Con Tierra Lateral Bticino Matix",
        price: 3890,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-1004"
      },
      {
        name: "Placa Armada Enchufe Doble 10A + Cargador USB Doble Tipo A+C Bticino Matix",
        price: 12990,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-1005"
      },
      {
        name: "Placa Armada Interruptor Simple 9/12 Bticino Matix",
        price: 2490,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-2001"
      },
      {
        name: "Placa Armada Interruptor Doble 9/15 Bticino Matix",
        price: 3490,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-2002"
      },
      {
        name: "Placa Armada Interruptor Combinación 9/24 Bticino Matix",
        price: 3290,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-2003"
      },
      {
        name: "Placa Armada Pulsador Timbre Con Luz Piloto Bticino Matix",
        price: 2990,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-2004"
      },
      {
        name: "Placa Armada Mixta Interruptor 9/12 + Enchufe Doble 10A Bticino Matix",
        price: 4890,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-2005"
      },
      {
        name: "Toma de Red RJ45 Categoría 6 Bticino Matix",
        price: 5990,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-3001"
      },
      {
        name: "Toma de Televisión Coaxial TV/SAT Bticino Matix",
        price: 3290,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-3002"
      },
      {
        name: "Enchufe Industrial Sobrepuesto Legrand IEC 309 2P+T 16A 220V IP44 (Azul)",
        price: 8990,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-4001"
      },
      {
        name: "Enchufe Industrial Sobrepuesto Legrand IEC 309 3P+N+T 32A 380V IP67 Estanco (Rojo)",
        price: 18990,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-4002"
      },
      {
        name: "Clavija / Macho Industrial Aéreo Legrand IEC 309 3P+N+T 32A 380V IP67 (Rojo)",
        price: 14990,
        category: "MÓDULOS Y ARTEFACTOS",
        quantity: 1,
        unit: "unid",
        skuCode: "MOD-4003"
      }
    ]
  },
  {
    categoryName: "MALLAS Y PUESTA A TIERRA (COOPERWELD, BARRAS, CÁMARAS Y SOLDADURA EXOTÉRMICA)",
    items: [
      {
        name: "Barra Cooperweld Puesta a Tierra 5/8\" x 1.5m Cobre Grado Eléctrico",
        price: 14990,
        category: "PUESTA A TIERRA",
        quantity: 1,
        unit: "unid",
        skuCode: "TIE-1001"
      },
      {
        name: "Barra Cooperweld Puesta a Tierra 5/8\" x 2.0m Alto Rendimiento",
        price: 19990,
        category: "PUESTA A TIERRA",
        quantity: 1,
        unit: "unid",
        skuCode: "TIE-1002"
      },
      {
        name: "Barra Cooperweld Puesta a Tierra 5/8\" x 3.0m Norma SEC",
        price: 29990,
        category: "PUESTA A TIERRA",
        quantity: 1,
        unit: "unid",
        skuCode: "TIE-1003"
      },
      {
        name: "Conector Bronce / Cobre a Compresión T-35 para Barra 5/8\"",
        price: 2490,
        category: "PUESTA A TIERRA",
        quantity: 1,
        unit: "unid",
        skuCode: "TIE-2001"
      },
      {
        name: "Prensa Bronce Cadweld / Opresor para Conexión Barra-Cable 16-25mm²",
        price: 2890,
        category: "PUESTA A TIERRA",
        quantity: 1,
        unit: "unid",
        skuCode: "TIE-2002"
      },
      {
        name: "Cámara Registro Puesta a Tierra PVC Con Tapa Reforzada",
        price: 4990,
        category: "PUESTA A TIERRA",
        quantity: 1,
        unit: "unid",
        skuCode: "TIE-3001"
      },
      {
        name: "Cámara Registro Puesta a Tierra Hormigón Con Tapa 30x30cm Heavy Duty",
        price: 12990,
        category: "PUESTA A TIERRA",
        quantity: 1,
        unit: "unid",
        skuCode: "TIE-3002"
      },
      {
        name: "Saco Aditivo Tratamiento Suelo Gel Bentonita / Gem Puesta a Tierra 5kg",
        price: 12990,
        category: "PUESTA A TIERRA",
        quantity: 1,
        unit: "saco",
        skuCode: "TIE-4001"
      },
      {
        name: "Molde de Grafito para Soldadura Exotérmica Cable 25mm² a Barra 5/8\"",
        price: 49990,
        category: "PUESTA A TIERRA",
        quantity: 1,
        unit: "unid",
        skuCode: "TIE-5001"
      },
      {
        name: "Cartucho Carga Soldadura Exotérmica 65g Con Disco de Retención",
        price: 6990,
        category: "PUESTA A TIERRA",
        quantity: 1,
        unit: "unid",
        skuCode: "TIE-5002"
      },
      {
        name: "Barra Equipotencial de Cobre Busbar 10 Perforaciones Con Aisladores y Soporte",
        price: 24990,
        category: "PUESTA A TIERRA",
        quantity: 1,
        unit: "unid",
        skuCode: "TIE-6001"
      }
    ]
  },
  {
    categoryName: "CONSUMIBLES DE HERRAMIENTAS, PERFORACIÓN Y CORTE",
    items: [
      {
        name: "Broca Concreto SDS Plus 6mm x 160mm Alta Durabilidad",
        price: 2990,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "unid",
        skuCode: "HER-1006"
      },
      {
        name: "Broca Concreto SDS Plus 8mm x 160mm Alta Durabilidad",
        price: 3490,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "unid",
        skuCode: "HER-1008"
      },
      {
        name: "Broca Concreto SDS Plus 10mm x 160mm Heavy Duty",
        price: 4290,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "unid",
        skuCode: "HER-1010"
      },
      {
        name: "Broca Concreto SDS Plus 12mm x 200mm Heavy Duty",
        price: 5490,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "unid",
        skuCode: "HER-1012"
      },
      {
        name: "Juego de Brocas para Metal HSS Titanio 1.5mm a 10mm (13 Piezas)",
        price: 12990,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "juego",
        skuCode: "HER-2001"
      },
      {
        name: "Broca Escalonada HSS Titanio 4mm - 20mm para Perforación de Tableros y Cajas Metálicas",
        price: 8990,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "unid",
        skuCode: "HER-2002"
      },
      {
        name: "Broca Escalonada HSS Titanio 4mm - 32mm para Tableros Grandes",
        price: 14990,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "unid",
        skuCode: "HER-2003"
      },
      {
        name: "Sierra Copa Bimetálica 20mm (3/4\") Con Mandril para EMT / Cajas Metálicas",
        price: 6990,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "unid",
        skuCode: "HER-3020"
      },
      {
        name: "Sierra Copa Bimetálica 25mm (1\") Con Mandril para EMT / Cajas Metálicas",
        price: 7990,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "unid",
        skuCode: "HER-3025"
      },
      {
        name: "Sierra Copa Bimetálica 32mm (1-1/4\") para Tableros y PVC",
        price: 8990,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "unid",
        skuCode: "HER-3032"
      },
      {
        name: "Sierra Copa Bimetálica 50mm (2\") para Pases de Cable y Conduits",
        price: 11990,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "unid",
        skuCode: "HER-3050"
      },
      {
        name: "Juego Sierra Copa Madera y Volcanita 19mm a 64mm (8 Piezas)",
        price: 9990,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "juego",
        skuCode: "HER-3080"
      },
      {
        name: "Disco de Corte Fino para Metal / Inox 4.5\" x 1.0mm para Esmeril (Pack 10u)",
        price: 6990,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "pack",
        skuCode: "HER-4001"
      },
      {
        name: "Disco de Desbaste Metal 4.5\" x 6.0mm para Esmeril",
        price: 1890,
        category: "HERRAMIENTAS Y CONSUMIBLES",
        quantity: 1,
        unit: "unid",
        skuCode: "HER-4002"
      }
    ]
  },
  {
    categoryName: "TERMINALES, BORNAS DIN, ZIP TIES, CINTAS Y CONSUMIBLES TÉCNICOS",
    items: [
      {
        name: "Amarracables / Zip Ties UV Negros 100mm x 2.5mm (Pack 100u)",
        price: 1290,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "ZIP-1010"
      },
      {
        name: "Amarracables / Zip Ties UV Negros 150mm x 3.6mm (Pack 100u)",
        price: 1890,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "ZIP-1015"
      },
      {
        name: "Amarracables / Zip Ties UV Negros 200mm x 3.6mm (Pack 100u)",
        price: 2490,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "ZIP-1020"
      },
      {
        name: "Amarracables / Zip Ties UV Negros 300mm x 4.8mm (Pack 100u)",
        price: 3890,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "ZIP-1030"
      },
      {
        name: "Amarracables / Zip Ties UV Negros 400mm x 4.8mm (Pack 100u)",
        price: 5490,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "ZIP-1040"
      },
      {
        name: "Amarracables / Zip Ties Blancos 200mm x 3.6mm (Pack 100u)",
        price: 2290,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "ZIP-2020"
      },
      {
        name: "Amarracables / Zip Ties Blancos 300mm x 4.8mm (Pack 100u)",
        price: 3490,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "ZIP-2030"
      },
      {
        name: "Borna de Conexión para Riel DIN 2.5mm² Gris (Paso de Cable)",
        price: 890,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "BOR-1025"
      },
      {
        name: "Borna de Conexión para Riel DIN 4.0mm² Gris (Paso de Cable)",
        price: 1190,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "BOR-1040"
      },
      {
        name: "Borna de Conexión para Riel DIN 6.0mm² Gris (Paso de Cable)",
        price: 1490,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "BOR-1060"
      },
      {
        name: "Borna de Conexión para Riel DIN 10.0mm² Gris",
        price: 1990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "BOR-1100"
      },
      {
        name: "Borna de Tierra Verde/Amarillo para Riel DIN 2.5mm² - 6.0mm²",
        price: 1890,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "BOR-2001"
      },
      {
        name: "Peine de Fase Cobre Aislado Horquilla 12 Módulos Monofásico",
        price: 4990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "INS-1001"
      },
      {
        name: "Peine de Fase Cobre Aislado Horquilla 24 Módulos Monofásico",
        price: 7990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "INS-1002"
      },
      {
        name: "Peine de Fase Cobre Trifásico 12 Módulos (L1-L2-L3)",
        price: 8990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "INS-1003"
      },
      {
        name: "Pack Conectores Rápidos Tipo Wago Lever 2 Vías (10u)",
        price: 3290,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-2001"
      },
      {
        name: "Pack Conectores Rápidos Tipo Wago Lever 3 Vías (10u)",
        price: 3990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-2002"
      },
      {
        name: "Pack Conectores Rápidos Tipo Wago Lever 5 Vías (10u)",
        price: 5490,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-2003"
      },
      {
        name: "Conectores Resorte / Capuchones Aislados para Empalme Conector Gorro (Pack 100u)",
        price: 2990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-2004"
      },
      {
        name: "Cinta Aislante Vinílica Negra 3M Temflex 1700 (18m x 19mm)",
        price: 1290,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "rollo",
        skuCode: "INS-3001"
      },
      {
        name: "Cinta Aislante Profesional 3M Super 33+ Alta Resistencia Térmica",
        price: 3490,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "rollo",
        skuCode: "INS-3002"
      },
      {
        name: "Cinta Autofundente de Alta Tensión 3M Scotch 23 (Rollo 9.1m)",
        price: 8990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "rollo",
        skuCode: "INS-3003"
      },
      {
        name: "Kit Espageti / Tubo Termocontraíble Surtido varios Diámetros (1.5mm a 15mm) Pack 100u",
        price: 4990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-3004"
      },
      {
        name: "Pack Ferrules / Punteras Aisladas 1.5mm² Con Aislamiento (100u)",
        price: 2990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-4015"
      },
      {
        name: "Pack Ferrules / Punteras Aisladas 2.5mm² Con Aislamiento (100u)",
        price: 3490,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-4025"
      },
      {
        name: "Pack Ferrules / Punteras Aisladas 4.0mm² Con Aislamiento (100u)",
        price: 4290,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-4040"
      },
      {
        name: "Pack Ferrules / Punteras Aisladas 6.0mm² Con Aislamiento (100u)",
        price: 5490,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-4060"
      },
      {
        name: "Pack Ferrules / Punteras Aisladas 10.0mm² Con Aislamiento (50u)",
        price: 5990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-4100"
      },
      {
        name: "Pack Ferrules / Punteras Aisladas 16.0mm² Con Aislamiento (50u)",
        price: 7990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-4160"
      },
      {
        name: "Pack Ferrules / Punteras Aisladas 25.0mm² Con Aislamiento (25u)",
        price: 8990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-4250"
      },
      {
        name: "Pack Terminales Ojo Aislados Azul/Rojo 2.5mm² - Ojo 1/4\" (50u)",
        price: 3490,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-5010"
      },
      {
        name: "Pack Terminales Horquilla Aislados Azul/Rojo 2.5mm² (50u)",
        price: 3290,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "pack",
        skuCode: "INS-5020"
      },
      {
        name: "Pasta Lubricante Tiracables 1 Litro para Canalizaciones",
        price: 6990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "tarro",
        skuCode: "INS-6001"
      },
      {
        name: "Guía Pasacables Fibra de Vidrio 15 Metros Con Puntera Flexible",
        price: 8990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "INS-6002"
      },
      {
        name: "Guía Pasacables Profesional Poliéster Trenzado 30 Metros",
        price: 18990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "INS-6003"
      },
      {
        name: "Alicate Pelacables Automático Crimpador para Ferrules 0.25-10mm²",
        price: 19990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "INS-7001"
      },
      {
        name: "Alicate Prensaterminales Hidráulico 10-120mm² para Terminales de Cobre",
        price: 48990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "INS-7002"
      },
      {
        name: "Juego de Destornilladores Aislados 1000V VDE (6 Piezas)",
        price: 18990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "juego",
        skuCode: "INS-7003"
      },
      {
        name: "Multímetro Digital True-RMS Profesional Categoría III 600V Con Pinza",
        price: 29990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "INS-8001"
      },
      {
        name: "Telurómetro Digital para Medición de Resistencia de Puesta a Tierra (3 Jabalinas)",
        price: 119990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "INS-8002"
      },
      {
        name: "Probador / Verificador de Disyuntores Diferenciales RCD y Tensión Bticino",
        price: 34990,
        category: "CONSUMIBLES Y MONTAJE",
        quantity: 1,
        unit: "unid",
        skuCode: "INS-8003"
      }
    ]
  }
];

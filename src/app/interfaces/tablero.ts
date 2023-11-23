export interface IRTablero {
  correctProcess: boolean;
  data: ReporteTableo;
  message: string;
}

export interface ReporteTableo {
  totalVentasDia: number;
  totalVentasCanceladas: number;
  totalPedidosDia: number;
  totalVentasEnero: number;
  totalVentasFebrero: number;
  totalVentasMarzo: number;
  totalVentasAbril: number;
  totalVentasMayo: number;
  totalVentasJunio: number;
  totalVentasJulio: number;
  totalVentasAgosto: number;
  totalVentasSeptiembre: number;
  totalVentasOctubre: string;
  totalVentasNoviembre: number;
  totalVentasDiciembre: number;
}

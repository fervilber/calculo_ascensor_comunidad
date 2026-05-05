import React, { useState, useEffect } from 'react';
import {
Calculator, Info, Users, Settings2, TrendingUp,
Receipt, ArrowRight, ExternalLink, History,
AlertCircle, FileText, Download, Loader2, Building2
} from 'lucide-react';

const App = () => {
// Estados para las variables
const [nombreComunidad, setNombreComunidad] = useState('calle Zigia');
const [costeInicial, setCosteInicial] = useState(63230);
const [anios, setAnios] = useState(14);
const [vecinosOriginales, setVecinosOriginales] = useState(6);
const [vecinosNuevos, setVecinosNuevos] = useState(1);
const [mantenimientoAnual, setMantenimientoAnual] = useState(1200);
const [ipcAcumulado, setIpcAcumulado] = useState(32.6);
const [depreciacion, setDepreciacion] = useState(0);
const [isGenerating, setIsGenerating] = useState(false);

// Cargar librería html2pdf
useEffect(() => {
const script = document.createElement('script');
script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
script.async = true;
document.body.appendChild(script);
}, []);

// Formateador de moneda
const formatEuro = (valor) =>
valor.toLocaleString('es-ES', {
minimumFractionDigits: 2,
maximumFractionDigits: 2
});

// Cálculos
const totalVecinos = vecinosOriginales + vecinosNuevos;
const cuotaObraBase = costeInicial / totalVecinos;
const cuotaObraActualizada = cuotaObraBase * (1 + (ipcAcumulado / 100));
const cuotaObraFinal = cuotaObraActualizada * (1 - (depreciacion / 100));
const mantenimientoTotalHistorico = mantenimientoAnual * anios;
const cuotaMantenimiento = mantenimientoTotalHistorico / totalVecinos;
const totalAPagar = cuotaObraFinal + cuotaMantenimiento;
const compensacionPorVecinoOriginal = totalAPagar / vecinosOriginales;

const downloadPDF = () => {
if (typeof window.html2pdf === 'undefined') {
alert("La librería aún se está cargando...");
return;
}
setIsGenerating(true);
const element = document.getElementById('informe-pdf');
const opt = {
margin: [10, 10],
filename: `Informe_Ascensor_${nombreComunidad.replace(/\s+/g, '_')}.pdf`,
image: { type: 'jpeg', quality: 0.98 },
html2canvas: { scale: 2, useCORS: true },
jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
};

window.html2pdf().set(opt).from(element).save().then(() => {
setIsGenerating(false);
}).catch(err => {
console.error(err);
setIsGenerating(false);
});
};

return (
<div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-12">
    <div className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-slate-800 flex items-center justify-center gap-3">
                    <Calculator className="text-blue-600" />
                    Calculadora de Ascensor
                </h1>
                <p className="text-slate-600 mt-2">Cálculo de cuotas de incorporación según LPH</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Variables de Entrada */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-5">
                    <h2 className="text-xl font-semibold flex items-center gap-2 border-b pb-3 text-slate-700">
                        <Settings2 size={20} className="text-blue-500" />
                        Datos de la Comunidad
                    </h2>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Nombre de la Comunidad</label>
                        <div className="relative">
                            <Building2 className="absolute left-3 top-2.5 text-slate-400" size={18} />
                            <input type="text" value={nombreComunidad} onChange={(e)=>
                            setNombreComunidad(e.target.value)}
                            className="w-full pl-10 p-2 border border-slate-300 rounded-lg focus:ring-2
                            focus:ring-blue-500 outline-none"
                            placeholder="Ej: calle Zigia"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Coste Obra (€)</label>
                            <input type="number" value={costeInicial} onChange={(e)=>
                            setCosteInicial(Number(e.target.value))}
                            className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500
                            outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Años de uso</label>
                            <input type="number" value={anios} onChange={(e)=> setAnios(Number(e.target.value))}
                            className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500
                            outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="text-sm font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                                IPC Acumulado (%)
                                <a href="https://www.ine.es/varipc/index.do" target="_blank" rel="noopener noreferrer"
                                    className="text-blue-600 hover:text-blue-800">
                                    <ExternalLink size={14} />
                                </a>
                            </label>
                            <input type="number" step="0.1" value={ipcAcumulado} onChange={(e)=>
                            setIpcAcumulado(Number(e.target.value))}
                            className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500
                            outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Depreciación (%)</label>
                            <input type="number" value={depreciacion} onChange={(e)=>
                            setDepreciacion(Number(e.target.value))}
                            className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500
                            outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Vecinos Activos</label>
                            <input type="number" value={vecinosOriginales} onChange={(e)=>
                            setVecinosOriginales(Number(e.target.value))}
                            className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500
                            outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Vecinos Nuevos</label>
                            <input type="number" value={vecinosNuevos} onChange={(e)=>
                            setVecinosNuevos(Number(e.target.value))}
                            className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500
                            outline-none"
                            />
                        </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                        <label className="block text-sm font-bold text-blue-900 mb-1">Mantenimiento Medio Anual Actual
                            (€)</label>
                        <input type="number" step="50" value={mantenimientoAnual} onChange={(e)=>
                        setMantenimientoAnual(Number(e.target.value))}
                        className="w-full p-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500
                        outline-none font-semibold text-blue-900"
                        />
                        <p className="mt-2 text-[10px] text-blue-700 flex gap-1 items-start leading-tight">
                            <AlertCircle size={12} className="shrink-0 mt-0.5" />
                            Al ser un valor medio actual, no se le aplica el IPC (ya está actualizado). Introduce lo que
                            se paga hoy de media anual por el ascensor.
                        </p>
                    </div>
                </div>

                {/* Resultados y Botón */}
                <div className="space-y-6">
                    <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-sm font-medium opacity-80 mb-1">Cuota total por nuevo vecino</h2>
                            <div className="text-4xl font-bold">{formatEuro(totalAPagar)} €</div>
                        </div>
                        <Receipt className="absolute -right-4 -bottom-4 text-blue-500 opacity-20" size={100} />
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Liquidación
                            Detallada</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Obra (IPC incl.)</span>
                                <span className="font-bold">{formatEuro(cuotaObraFinal)} €</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Mantenimiento Histórico</span>
                                <span className="font-bold">{formatEuro(cuotaMantenimiento)} €</span>
                            </div>
                            <div
                                className="pt-3 border-t border-slate-100 flex justify-between items-center bg-slate-50 -mx-6 px-6 p-4">
                                <span className="text-blue-900 font-bold text-sm">Reembolso por vecino fundador</span>
                                <span
                                    className="text-xl font-black text-blue-600">{formatEuro(compensacionPorVecinoOriginal)}
                                    €</span>
                            </div>
                        </div>
                    </div>

                    <button onClick={downloadPDF} disabled={isGenerating}
                        className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-3 disabled:opacity-70">
                        {isGenerating ?
                        <Loader2 className="animate-spin" /> :
                        <Download size={20} />}
                        {isGenerating ? "Generando PDF..." : "Descargar Informe PDF"}
                    </button>
                </div>
            </div>
        </div>
    </div>

    {/* ELEMENTO PDF (Invisible) */}
    <div style={{ position: 'absolute' , left: '-9999px' , top: '0' , width: '210mm' }}>
        <div id="informe-pdf" className="p-10 bg-white text-slate-900 min-h-[296mm] leading-tight text-sm">
            <header className="border-b-4 border-blue-600 pb-4 mb-6 flex justify-between items-end">
                <div>
                    <h1 className="text-xl font-bold uppercase tracking-tighter">Informe de Incorporación al Ascensor
                    </h1>
                    <p className="text-blue-600 font-bold">Comunidad de Propietarios: {nombreComunidad}</p>
                </div>
                <p className="text-[10px] text-slate-400 uppercase">Documento de Carácter Técnico</p>
            </header>

            <section className="mb-4">
                <h2 className="text-xs font-bold bg-slate-100 p-1.5 mb-2 border-l-4 border-blue-600 uppercase">1.
                    Justificación Legal</h2>
                <p className="text-[11px] text-justify leading-snug">
                    En virtud del Artículo 17.2 de la Ley de Propiedad Horizontal (LPH), se procede al cálculo de la
                    cuota de participación para <strong>{vecinosNuevos} nuevo(s) vecino(s)</strong>. El cálculo
                    equilibra la inversión realizada hace <strong>{anios} años</strong> por los propietarios fundadores
                    con el uso actual de la infraestructura por un total de <strong>{totalVecinos} usuarios</strong>.
                </p>
            </section>

            <section className="mb-4">
                <h2 className="text-xs font-bold bg-slate-100 p-1.5 mb-2 border-l-4 border-blue-600 uppercase">2.
                    Parámetros de Cálculo</h2>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2 border border-slate-200 rounded">
                        <span className="font-bold block text-slate-500 uppercase">Inversión Obra</span>
                        Coste inicial: {formatEuro(costeInicial)} € <br />
                        Actualización IPC: {ipcAcumulado}%
                    </div>
                    <div className="p-2 border border-slate-200 rounded">
                        <span className="font-bold block text-slate-500 uppercase">Mantenimiento</span>
                        Media anual actual: {formatEuro(mantenimientoAnual)} € <br />
                        Total histórico ({anios} años): {formatEuro(mantenimientoTotalHistorico)} €
                    </div>
                </div>
            </section>

            <section className="mb-6">
                <h2 className="text-xs font-bold bg-slate-100 p-1.5 mb-3 border-l-4 border-blue-600 uppercase">3.
                    Liquidación Económica</h2>
                <table className="w-full text-xs border-collapse">
                    <thead>
                        <tr className="bg-slate-50 border-y border-slate-200">
                            <th className="p-2 text-left">Concepto</th>
                            <th className="p-2 text-right">Base de Reparto</th>
                            <th className="p-2 text-right">Cuota Unitaria</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-slate-100">
                            <td className="p-2">
                                <strong>Cuota de Instalación Actualizada</strong><br />
                                <span className="text-[10px] text-slate-400">Su parte proporcional
                                    ({Math.round(1/totalVecinos*100)}%) ajustada a valor actual del dinero.</span>
                            </td>
                            <td className="p-2 text-right">{formatEuro(cuotaObraBase)} €</td>
                            <td className="p-2 text-right font-bold">{formatEuro(cuotaObraFinal)} €</td>
                        </tr>
                        <tr className="border-b border-slate-100">
                            <td className="p-2">
                                <strong>Cuota de Mantenimiento Acumulado</strong><br />
                                <span className="text-[10px] text-slate-400">Su parte proporcional de los gastos de
                                    conservación de los últimos {anios} años.</span>
                            </td>
                            <td className="p-2 text-right">{formatEuro(mantenimientoTotalHistorico)} €</td>
                            <td className="p-2 text-right font-bold">{formatEuro(cuotaMantenimiento)} €</td>
                        </tr>
                        <tr className="bg-blue-600 text-white font-bold">
                            <td className="p-3 text-sm" colSpan="2 uppercase tracking-wide">Importe Total a Ingresar por
                                Nuevo Vecino</td>
                            <td className="p-3 text-right text-base">{formatEuro(totalAPagar)} €</td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <section className="mb-10">
                <h2 className="text-xs font-bold bg-slate-100 p-1.5 mb-3 border-l-4 border-blue-600 uppercase">4.
                    Compensación a Propietarios Fundadores</h2>
                <p className="text-[11px] mb-3">
                    Dicho importe será distribuido a partes iguales entre los <strong>{vecinosOriginales}
                        vecinos</strong> que costearon el sistema originalmente.
                </p>
                <div className="bg-blue-50 p-4 border border-blue-200 flex justify-between items-center rounded-lg">
                    <span className="text-[10px] font-bold text-blue-900 uppercase">Compensación neta a percibir por
                        cada fundador:</span>
                    <span
                        className="text-xl font-black text-blue-700 tracking-tight">{formatEuro(compensacionPorVecinoOriginal)}
                        €</span>
                </div>
            </section>

            <footer className="mt-auto pt-8 border-t border-slate-200 grid grid-cols-2 gap-10 text-center text-[10px]">
                <div>
                    <div className="h-16 border-b border-slate-300 mb-2"></div>
                    <p className="font-bold">Administración / Presidencia</p>
                    <p className="text-slate-400">Sello y Firma</p>
                </div>
                <div>
                    <div className="h-16 border-b border-slate-300 mb-2"></div>
                    <p className="font-bold">Aceptación Propietario</p>
                    <p className="text-slate-400">Firma del Interesado</p>
                </div>
            </footer>
        </div>
    </div>
</div>
);
};

export default App;
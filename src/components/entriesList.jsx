import { useFormStore } from "../context/formContext";

export default function EntriesList() {
  const { entries, clearAll } = useFormStore();

  return (
    <div className="border border-white w-fit p-4 rounded-xl">
      <h4 className="font-semibold">Entradas Guardadas</h4>

      {entries.length === 0 ? (
        <p className="mt-6">No hay nada</p>
      ) : (
        <table className="mt-4 border-separate border-spacing-0">
          <thead>
            <tr className="[&>th]:px-3 [&>th]:py-2 text-left">
              <th className="border border-gray-300">Nombre</th>
              <th className="border border-gray-300">Apellido</th>
              <th className="border border-gray-300">Correo</th>
              <th className="border border-gray-300">Contraseña</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {entries.map((e, i) => (
              <tr key={e.id ?? i} className="[&>td]:px-3 [&>td]:py-2">
                <td className="border border-gray-300">{e.nombre}</td>
                <td className="border border-gray-300">{e.apellido}</td>
                <td className="border border-gray-300">{e.correo}</td>
                <td className="border border-gray-300">
                  {"•".repeat((e.password ?? "").length)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button onClick={clearAll} className="mt-5">Limpiar</button>
    </div>
  );
}

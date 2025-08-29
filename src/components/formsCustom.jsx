import { useForm } from "react-hook-form";
import { useFormStore } from "../context/formContext";
import { zodResolver } from "@hookform/resolvers/zod";
// import { entrySchema } from "../schema/entrySchema"; 
import { entrySchemaReact } from "../schema/entrySchemaReact";

export default function FormsCustom() {
  const { addEntry } = useFormStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(entrySchemaReact),
    defaultValues: { nombre: "", apellido: "", correo: "", password: "", confirmPassword: "" },
    mode: "onSubmit"
  });

  const onSubmit = (data) => {
    const { confirmPassword, ...clean } = data;
    addEntry({ id: Date.now(), ...clean });
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col justify-start items-start border border-white p-6 gap-4 max-w-md w-full"
    >
      <h4 className="font-bold text-2xl">Formulario Registro</h4>

      {/* Nombre */}
      <div className="flex flex-col gap-1 w-full">
        <input
          {...register("nombre")}
          placeholder="Ingrese su Nombre"
          className="p-2 w-full border border-blue-400 focus:outline-none"
        />
        {errors.nombre && (
          <small className="text-red-500">{errors.nombre.message}</small>
        )}
      </div>

      {/* Apellido */}
      <div className="flex flex-col gap-1 w-full">
        <input
          {...register("apellido")}
          placeholder="Ingrese su Apellido"
          className="p-2 w-full border border-blue-400 focus:outline-none"
        />
        {errors.apellido && (
          <small className="text-red-500">{errors.apellido.message}</small>
        )}
      </div>

      <div className="flex flex-col gap-1 w-full">
        <input
          type="email"
          {...register("correo")}
          placeholder="Ingrese su Correo"
          className="p-2 w-full border border-blue-400 focus:outline-none"
        />
        {errors.correo && (
          <small className="text-red-500">{errors.correo.message}</small>
        )}
      </div>

      <div className="flex flex-col gap-1 w-full">
        <input
          type="password"
          {...register("password")}
          placeholder="Ingrese su Contraseña"
          className="p-2 w-full border border-blue-400 focus:outline-none"
        />
        {errors.password && <small className="text-red-500">{errors.password.message}</small>}
      </div>

      <div className="flex flex-col gap-1 w-full">
        <input
          type="password"
          {...register("confirmPassword")}
          placeholder="Confirme su Contraseña"
          className="p-2 w-full border border-blue-400 focus:outline-none"
        />
        {errors.confirmPassword && <small className="text-red-500">{errors.confirmPassword.message}</small>}
      </div>

      <p className="text-sm opacity-80">
        Estoy de acuerdo con Términos y Condiciones
      </p>

      <button
        type="submit"
        className="rounded-none mt-2 px-4 py-2 border border-white hover:bg-white hover:text-black transition"
      >
        Registrar
      </button>

      <a className="text-sm underline" href="#">
        ¿Ya tengo cuenta?
      </a>
    </form>
  );
}

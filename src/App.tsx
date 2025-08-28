import Button from "./components/Button";
import TextInput from "./components/TextInput";
import Label from "./components/Label";
import SelectInput from "./components/SelectInput";
import TextArea from "./components/TextArea";
import FileInput from "./components/FileInput";
import { useEffect, useState } from "react";
import { initializeTheme, currentTheme, setTheme } from "./hooks/useTheme";
import RangeInput from "./components/RangeInput";
import SwitchButton from "./components/SwitchButton";
import RadioInput from "./components/RadioInput";
import Header from "./components/Header";

function App() {
  const [menuOverflow, setMenuOverflow] = useState(false);

  const navLinkClassName = `text-${
    menuOverflow ? "black" : "white"
  } whitespace-nowrap`;

  useEffect(() => {
    initializeTheme();
  }, []);

  const overFlowMenu = (value: boolean) => {
    setMenuOverflow(value);
  };

  return (
    <>
      <Header
        titleNode={
          <h1 className="text-2xl font-bold text-white text-nowrap">
            Mi Aplicación
          </h1>
        }
        isMenuOverflowing={overFlowMenu}
      >
        <div
          className={`flex gap-4 items-center ${
            menuOverflow ? "flex-col" : "flex-row"
          }`}
        >
          <nav
            className={`flex gap-2 pl-3 py-6 ${
              menuOverflow ? "flex-col" : "flex-row"
            }`}
          >
            <a href="" className={navLinkClassName}>
              ejemplo 1
            </a>
            <a href="" className={navLinkClassName}>
              ejemplo 2
            </a>
            <a href="" className={navLinkClassName}>
              ejemplo 3
            </a>
            <a href="" className={navLinkClassName}>
              ejemplo 4
            </a>
            <a href="" className={navLinkClassName}>
              ejemplo 5
            </a>
            <a href="" className={navLinkClassName}>
              ejemplo 5
            </a>
            <a href="" className={navLinkClassName}>
              ejemplo 5
            </a>
          </nav>
          <label htmlFor="theme-switch" className="flex gap-2">
            <span
              className={`text-nowrap ${
                menuOverflow
                  ? "text-black dark:text-white"
                  : "text-white dark:text-black"
              }`}
            >
              Modo oscuro
            </span>
            <SwitchButton
              checked={currentTheme() === "dark"}
              onClick={() => {
                setTheme(currentTheme() === "dark" ? "light" : "dark");
              }}
            />
          </label>
        </div>
      </Header>
      <div
        className={`relative transition-colors w-full min-h-screen bg-cyan-50  dark:bg-neutral-800 pt-20`}
      >
        <form className="max-w-[500px] mx-auto flex flex-col gap-4 p-2 ">
          <Label value="Email">
            <TextInput
              id="email"
              name="email"
              type="email"
              placeholder="Ingresa tu email"
            />
          </Label>
          <Label value="Contraseña">
            <TextInput
              id="password"
              name="password"
              type="password"
              placeholder="Ingresa tu contraseña"
            />
          </Label>
          <Label value="Mensaje">
            <TextArea placeholder="Ingresa tu mensaje" maxLength={500} />
          </Label>
          <Label value="Pais">
            <SelectInput
              name="paises"
              variant="primary"
              search={true}
              options={[
                { value: "cl", label: "Chile" },
                { value: "ar", label: "Argentina" },
                { value: "pe", label: "Perú" },
                { value: "co", label: "Colombia" },
                { value: "bo", label: "Bolivia" },
                { value: "ve", label: "Venezuela" },
                { value: "br", label: "Brasil" },
                { value: "ur", label: "Uruguay" },
                { value: "usa", label: "Estados Unidos" },
                { value: "mx", label: "Mexico" },
              ]}
            />
          </Label>
          <Label value="Tipo usuario">
            <RadioInput
              name="tipo_usuario"
              options={[
                { value: "gratis", label: "Gratis" },
                { value: "premium", label: "Premium" },
                { value: "premium+", label: "Premium+" },
              ]}
            />
          </Label>
          <div className="mt-3">
            <FileInput
              name="imagen"
              label="Imagen de perfil"
              variant="primary"
              maxFiles={2}
              accept=".jpg, .png, .jpeg"
            />
          </div>
          <Label value="Nivel">
            <RangeInput displayValues={true} />
          </Label>

          <div className="flex gap-2 mt-2">
            <Button className="rounded-none" type="submit">
              Enviar
            </Button>
            <Button type="reset" variant="secondary">
              Cancelar
            </Button>
            <Button variant="danger">Eliminar</Button>
          </div>
        </form>
      </div>
    </>
  );
}

export default App;

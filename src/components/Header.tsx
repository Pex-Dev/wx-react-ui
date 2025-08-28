import clsx from "clsx";
import { useLayoutEffect, useRef, useState, useEffect } from "react";
import { twMerge } from "tailwind-merge";

interface HeaderProps {
  fixed?: boolean;
  titleNode?: React.ReactNode;
  children?: React.ReactNode;
  menuPosition?: "left" | "right";
  menuType?: "hamburger" | "drawer";
  headerClassName?: string;
  menuClassName?: string;
  isMenuOverflowing?: (value: boolean) => void;
}

export default function Header({
  fixed = false,
  titleNode = <h1 className="text-2xl text-white">Header</h1>,
  children,
  menuPosition = "left",
  menuType = "drawer",
  headerClassName,
  menuClassName,
  isMenuOverflowing,
}: HeaderProps) {
  const [menuOverflow, setMenuOverflow] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showMenuContent, setShowMenuContent] = useState(false);
  const [maxHeight, setMaxHeight] = useState("auto");
  const [overflowChecked, setOverflowChecked] = useState(false);

  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const drawerMenuRef = useRef<HTMLDivElement>(null);

  const initialHeaderPaddingX = useRef(20);
  const initialContentWidth = useRef<number>(0);
  const closedHeightRef = useRef(80);

  // Mide y calcula antes del primer paint
  useLayoutEffect(() => {
    const measureContent = () => {
      if (!headerRef.current || !titleRef.current || !contentRef.current)
        return;

      // Medir ancho real del contenido
      initialContentWidth.current = contentRef.current.scrollWidth;

      // Obtener padding horizontal
      const style = getComputedStyle(headerRef.current);
      const paddingLeft = parseFloat(style.paddingLeft) || 0;
      const paddingRight = parseFloat(style.paddingRight) || 0;
      initialHeaderPaddingX.current = paddingLeft + paddingRight;

      checkOverflow();
      setOverflowChecked(true);
    };

    measureContent();

    // Recalcular al cambiar tamaño
    const handleResize = () => checkOverflow();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const checkOverflow = () => {
    if (!headerRef.current || !titleRef.current) return;

    const headerWidth =
      headerRef.current.offsetWidth - initialHeaderPaddingX.current;
    const titleWidth = titleRef.current.offsetWidth;
    const contentWidth = initialContentWidth.current;

    closedHeightRef.current = headerRef.current.offsetHeight;

    const finalWidth = headerWidth < titleWidth + contentWidth;
    setMenuOverflow(finalWidth);
    isMenuOverflowing?.(finalWidth);
  };

  const getHeaderHeight = (ignoreContent: boolean = false): number => {
    if (!headerRef.current || !titleRef.current || !contentRef.current)
      return 0;

    const style = getComputedStyle(headerRef.current);
    const paddingTop = parseFloat(style.paddingTop) || 0;
    const paddingBottom = parseFloat(style.paddingBottom) || 0;
    const headerPaddingY = paddingTop + paddingBottom;

    const titleHeight = titleRef.current.offsetHeight;
    const contentHeight = ignoreContent ? 0 : contentRef.current.offsetHeight;

    return Math.max(titleHeight, contentHeight) + headerPaddingY;
  };

  // Cierre de menú por teclado o clic afuera
  useEffect(() => {
    if (!showMenu) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowMenu(false);
        setTimeout(() => setShowMenuContent(false), 300);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        drawerMenuRef.current &&
        !drawerMenuRef.current.contains(e.target as Node)
      ) {
        setShowMenu(false);
        setTimeout(() => setShowMenuContent(false), 300);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenu]);

  // Ajusta altura para animación de hamburguesa
  useEffect(() => {
    if (
      !headerRef.current ||
      !contentRef.current ||
      !titleRef.current ||
      !overflowChecked
    )
      return;

    const headerHeight = getHeaderHeight(menuOverflow);
    const openHeight =
      headerRef.current.offsetHeight + contentRef.current.offsetHeight;

    setMaxHeight(showMenu ? `${openHeight}px` : `${headerHeight}px`);
  }, [showMenu, overflowChecked, menuOverflow]);

  const headerBase =
    "flex items-center w-full justify-between bg-emerald-950 dark:bg-neutral-700 py-3 shadow-lg overflow-hidden";
  const menuBase =
    "fixed top-0 h-full w-[80vw] max-w-xs bg-white dark:bg-neutral-600 border-b z-30 shadow-xl transition-transform duration-300";

  const finalClassName = twMerge(
    clsx(
      headerBase,
      menuOverflow ? "px-4" : "px-20",
      fixed ? "fixed top-0 left-0 z-20" : "relative",
      menuType === "hamburger" && menuOverflow ? "flex-col" : "flex",
      headerClassName
    )
  );
  const finalMenuClassName = twMerge(
    clsx(
      menuBase,
      menuPosition === "right" ? "right-0" : "left-0",
      showMenu
        ? "translate-x-0"
        : menuPosition === "right"
        ? "translate-x-full"
        : "-translate-x-full",
      menuClassName
    )
  );

  const buttonMenu = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 6l16 0" />
      <path d="M4 12l16 0" />
      <path d="M4 18l16 0" />
    </svg>
  );

  return (
    <>
      {/* Ocultamos el header hasta que esté medido para evitar flashes */}
      <header
        ref={headerRef}
        className={`${finalClassName} ${!overflowChecked ? "invisible" : ""}`}
        style={{
          maxHeight,
          transition: "max-height 0.3s ease",
        }}
      >
        <div
          className={`w-full flex justify-between ${
            menuOverflow ? "flex-row-reverse items-center" : "flex-row"
          }`}
        >
          <div ref={titleRef} className={menuOverflow ? "mx-auto" : ""}>
            {titleNode}
          </div>
          {menuOverflow && children && (
            <button
              aria-label="Abrir menú"
              aria-controls="menu"
              className="flex items-center justify-center w-8 h-8 text-white"
              onClick={() => {
                setShowMenuContent((prev) => !prev);
                setTimeout(() => setShowMenu((prev) => !prev), 0);
              }}
            >
              {buttonMenu}
            </button>
          )}
        </div>
        {!menuOverflow ? (
          <div ref={contentRef}>{children}</div>
        ) : (
          menuType === "hamburger" && <div ref={contentRef}>{children}</div>
        )}
      </header>

      {menuOverflow && showMenuContent && menuType === "drawer" && (
        <div
          role="menu"
          id="header-menu"
          ref={drawerMenuRef}
          className={finalMenuClassName}
        >
          {children}
        </div>
      )}
    </>
  );
}

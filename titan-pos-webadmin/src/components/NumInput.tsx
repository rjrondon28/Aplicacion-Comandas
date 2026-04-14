/**
 * NumInput — input numérico amigable para precios y cantidades.
 * - Muestra el valor formateado con 2 decimales
 * - Al enfocar borra el cero para que el usuario empiece a escribir
 * - Solo acepta dígitos y un punto decimal (máx. 2 decimales)
 * - Al perder el foco formatea correctamente
 */

interface NumInputProps {
    value: number;
    onChange: (v: number) => void;
    decimals?: number;   // default 2
    min?: number;
    placeholder?: string;
    style?: React.CSSProperties;
    className?: string;
}

export function NumInput({ value, onChange, decimals = 2, min = 0, placeholder, style, className }: NumInputProps) {
    const fmt = (n: number) => n.toFixed(decimals);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value;
        // Solo permitir dígitos, punto o coma decimal
        if (/[^0-9.,]/.test(raw)) return;
        // Reemplazar coma por punto
        const normalized = raw.replace(',', '.');
        // No más de 1 punto
        if ((normalized.match(/\./g) ?? []).length > 1) return;
        // No más de `decimals` cifras decimales
        const parts = normalized.split('.');
        if (parts[1] !== undefined && parts[1].length > decimals) return;
        // Actualizar con el texto tal cual — parseamos al final (onBlur)
        // Pero notificamos el valor numérico ya
        const parsed = parseFloat(normalized);
        if (!isNaN(parsed) && parsed >= min) onChange(parsed);
        else if (normalized === '' || normalized === '.') onChange(0);
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        // Si el valor es 0, borra el campo para escribir limpio
        if (value === 0) e.target.value = '';
        else e.target.select();
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const parsed = parseFloat(e.target.value);
        const final = isNaN(parsed) ? 0 : Math.max(min, parsed);
        onChange(final);
        e.target.value = fmt(final);
    };

    return (
        <input
            type="text"
            inputMode="decimal"
            defaultValue={fmt(value)}
            key={value}  // re-monta cuando cambia externamente
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder ?? fmt(0)}
            style={style}
            className={className}
        />
    );
}

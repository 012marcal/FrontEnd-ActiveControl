import { Controller } from "react-hook-form";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

import { styled } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  "label + &": {
    marginTop: theme.spacing(1),
  },
  "& .MuiInputBase-input": {
    borderRadius: 8,
    position: "relative",
    backgroundColor: "#f3f4f6",
    border: "none",
    fontSize: 14,
    padding: "8px",
    transition: theme.transitions.create(["border-color", "box-shadow"]),
    // Use the system font instead of the default Roboto font.
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(","),
    "&:focus": {
      borderRadius: 8,
      border: "1px solid #6a7282",
      //   borderColor: "#e5e7eb",
      boxShadow: "0 0 0 0.2rem rgba(9,9,11,.25)",
    },
  },
}));

// type GenericSelectProps<T> = {
//   name: string;
//   label: string;
//   control: any;
//   errors?: any;
//   options: T[];
//   icon?: React.ElementType; // Componente de ícone opcional
//   rules?: any;
//   getOptionLabel: (option: T) => string;
//   getOptionValue: (option: T) => string | number;
// };

type InputFormProps = {
  name: string;
  label: string;
  control: any;
  errors?: any;
  rules?: any;
  multiline?: boolean;
  rows?: number;
  icon?: React.ReactNode;
  placeholder?: string;
};

export default function InputForm({
  name,
  label,
  control,
  errors,
  rules,
  multiline,
  rows,
  icon,
  placeholder,
}: InputFormProps) {
  return (
    <div className="space-y-2">
      <FormControl fullWidth size="small" error={!!errors[name]}>
        <label
          className="text-sm leading-none font-medium"
          id={`${name}-label`}
          htmlFor={name}
        >
          {label}
        </label>

        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field }) => (
            <BootstrapInput
              id={name}
              placeholder={placeholder}
              rows={rows}
              multiline={multiline}
              {...field}
              inputProps={{
                ...field, // inclui name, value, onChange
                name, // força o name no input interno
              }}
            />
          )}
        />

        {errors[name] && (
          <span className="text-sm text-red-700">{errors[name].message}</span>
        )}
      </FormControl>
    </div>
  );
}

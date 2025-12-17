import { Controller } from "react-hook-form";
import TextField from "@mui/material/TextField";
import CircularProgress from "@mui/material/CircularProgress";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

import { styled } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";
import NotificationApi from "./notificationApi";
import { useState } from "react";
import { useFormDialog } from "../hooks/useFormDialog";

type SelectItemProps<T> = {
  name: string;
  label?: string;
  placeholder?: string;
  control: any;
  errors?: any;
  options?: T[];
  emptyMessage?: string;
  loading?: boolean;
  getOptionLabel: (item: T) => React.ReactNode;
  getOptionValue: (item: T) => string | number;
  icon?: React.ReactNode;
  getOptionIcon?: (item: T) => any;
};

export default function SelectItem<T>({
  name,
  label,
  placeholder = "Selecione...",
  control,
  errors,
  options = [],
  emptyMessage = "Nenhum item disponível",
  loading = false,
  getOptionLabel,
  getOptionValue,
  icon,
  getOptionIcon,
}: SelectItemProps<T>) {
  const hasOptions = options && options.length > 0;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selectValue = field.value ?? "";

        return (
          <TextField
            id={name}
            name={name}
            select
            fullWidth
            // label={label}
            // disabled={disabled}
            value={selectValue}
            onChange={(e) => field.onChange(e.target.value || null)}
            error={!!errors?.[name]}
            // helperText={errors?.[name]?.message}
            className="w-full rounded-lg bg-gray-200/50 text-sm"
            slotProps={{
              select: {
                displayEmpty: true,
                MenuProps: {
                  PaperProps: {
                    sx: {
                      maxHeight: 305,
                      "& .MuiMenuItem-root.Mui-selected": {
                        backgroundColor: "#e5e7eb",
                      },
                    },
                  },
                },
              },
            }}
            sx={{
              // === Altura fixa do campo ===
              "& .MuiOutlinedInput-root": {
                height: "38px",
                minHeight: "38px",
                paddingInline: "12px",
                paddingBlock: "8px",
                margin: "4px 0px 0px",
                // margin: errors?.[name] ? "4px 0px 8px" : "4px 0px 0px",
              },

              "& .MuiSelect-select, & .MuiSelect-selectDisplay": {
                height: "38px",
                minHeight: "38px",
                display: "flex",
                alignItems: "center",
                padding: "0 12px",
                fontSize: "14px",
              },

              "& .MuiOutlinedInput-input": {
                padding: "0",
              },

              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },

              "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                {
                  border: "1px solid #9f9fa9",
                  boxShadow: "0 0 0 0.2rem rgba(9,9,11,.25)",
                },
            }}
          >
            <MenuItem value="">
              <span className="text-gray-500">{placeholder}</span>
            </MenuItem>

            {!hasOptions && !loading && (
              <MenuItem disabled>
                <span className="text-gray-500">{emptyMessage}</span>
              </MenuItem>
            )}

            {loading && (
              <MenuItem disabled>
                <CircularProgress size={14} />
              </MenuItem>
            )}

            {!loading &&
              hasOptions &&
              options.map((item) => (
                <MenuItem
                  key={getOptionValue(item)}
                  value={getOptionValue(item)}
                >
                  <div className="flex items-center gap-2">
                    {getOptionIcon?.(item)}
                    <div>{getOptionLabel(item)}</div>
                  </div>
                </MenuItem>
              ))}
          </TextField>
        );
      }}
    />
  );
}

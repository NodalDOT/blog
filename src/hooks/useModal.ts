import React from "react";

export const useModal = () => {
    const [open, setOpen] = React.useState(false);

    const openModal = React.useCallback(() => setOpen(true), []);
    const closeModal = React.useCallback(() => setOpen(false), []);

    return { open, openModal, closeModal };
};

import Swal from "sweetalert2";

export default function HeartLike() {
    function ConfirmAlert() {
        Swal.fire({
            title: "Aprovada!",
            text: "Obrigado por comprar conosco!",
            icon: "success"
        });
    }

    function doubleAlert() {
        Swal.fire({
            title: "Aprovada",
            text: "Confira seu carrinho",
            icon: "success",
        }). then ((result) => {
            Swal.fire({
                position: "top-end",
                toast: true,
                icon: "success",
                title: "Produto Adiciconado",
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
            });
        });
    }
    return { ConfirmAlert, doubleAlert };
}

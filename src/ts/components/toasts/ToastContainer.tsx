import MdOutlineClose from "@material-symbols/svg-400/outlined/close-fill.svg";
import MdOutlineCheck from "@material-symbols/svg-600/outlined/check-fill.svg";
import MdOutlineError from "@material-symbols/svg-600/outlined/error-fill.svg";
import MdOutlineInfo from "@material-symbols/svg-600/outlined/info-fill.svg";
import MdOutlineWarning from "@material-symbols/svg-600/outlined/warning-fill.svg";

import {
	type CloseButtonProps,
	ToastContainer as ToastifyContainer,
} from "react-toastify/unstyled";

function CloseToastButton({ closeToast }: CloseButtonProps) {
	return (
		<button type="button" className="close-toast-btn driftwood-btn">
			<MdOutlineClose className="driftwood-icon" onClick={closeToast} />
		</button>
	);
}

export default function ToastContainer() {
	return (
		<ToastifyContainer
			toastClassName="driftwood-toast"
			position="bottom-left"
			icon={({ type }) => {
				switch (type) {
					case "info":
						return (
							<MdOutlineInfo className="driftwood-icon driftwood-info-icon toast-icon" />
						);
					case "error":
						return (
							<MdOutlineError className="driftwood-icon driftwood-error-icon toast-icon" />
						);
					case "success":
						return (
							<MdOutlineCheck className="driftwood-icon driftwood-success-icon toast-icon" />
						);
					case "warning":
						return (
							<MdOutlineWarning className="driftwood-icon driftwood-warning-icon toast-icon" />
						);
					default:
						return null;
				}
			}}
			closeButton={CloseToastButton}
		/>
	);
}

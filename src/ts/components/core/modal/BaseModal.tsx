import classNames from "classnames";
import type { ComponentChildren } from "preact";
import { Modal, type ModalProps } from "react-bootstrap";

export type BaseModalProps = OmitExtend<
	ModalProps,
	{
		show?: boolean;
		onHide?: () => void;
		dialogClassName?: string;
		backdropClassName?: string;
		children: ComponentChildren;
	}
>;

export default function BaseModal({
	show = false,
	onHide,
	children,
	dialogClassName,
	backdropClassName,
	...otherProps
}: BaseModalProps) {
	return (
		<Modal
			{...otherProps}
			animation
			show={show}
			onHide={onHide}
			dialogClassName={classNames("driftwood-modal modal-modern", dialogClassName)}
			backdropClassName={classNames("driftwood-modal-backdrop", backdropClassName)}
		>
			{children}
		</Modal>
	);
}

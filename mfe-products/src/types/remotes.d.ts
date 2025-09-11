declare module "remoteApp/RemoteApp" {
  const RemoteApp: React.ComponentType;
  export default RemoteApp;
}

declare module "mfeProducts/ProductsApp" {
  const ProductsApp: React.ComponentType;
  export default ProductsApp;
}

declare module "mfeProfile/ProfileApp" {
  const ProfileApp: React.ComponentType;
  export default ProfileApp;
}

declare module "sharedDesignSystem/Button" {
  import * as React from "react";

  export interface ButtonProps extends React.ComponentProps<"button"> {
    variant?:
      | "default"
      | "destructive"
      | "outline"
      | "secondary"
      | "ghost"
      | "link";
    size?: "default" | "sm" | "lg" | "icon";
    asChild?: boolean;
  }

  export const Button: React.ComponentType<ButtonProps>;
  export default Button;
}

declare module "sharedDesignSystem/Card" {
  import * as React from "react";

  export type CardProps = React.ComponentProps<"div">;
  export type CardHeaderProps = React.ComponentProps<"div">;
  export type CardTitleProps = React.ComponentProps<"div">;
  export type CardDescriptionProps = React.ComponentProps<"div">;
  export type CardContentProps = React.ComponentProps<"div">;
  export type CardFooterProps = React.ComponentProps<"div">;
  export type CardActionProps = React.ComponentProps<"div">;

  export const Card: React.ComponentType<CardProps>;
  export const CardHeader: React.ComponentType<CardHeaderProps>;
  export const CardTitle: React.ComponentType<CardTitleProps>;
  export const CardDescription: React.ComponentType<CardDescriptionProps>;
  export const CardContent: React.ComponentType<CardContentProps>;
  export const CardFooter: React.ComponentType<CardFooterProps>;
  export const CardAction: React.ComponentType<CardActionProps>;

  const CardComponent: React.ComponentType<CardProps>;
  export default CardComponent;
}

declare module "sharedDesignSystem/Modal" {
  export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
  }
  const Modal: React.ComponentType<ModalProps>;
  export default Modal;
}

declare module "sharedDesignSystem/LoadingSpinner" {
  export interface LoadingSpinnerProps {
    size?: "small" | "medium" | "large";
    color?: string;
  }
  const LoadingSpinner: React.ComponentType<LoadingSpinnerProps>;
  export default LoadingSpinner;
}

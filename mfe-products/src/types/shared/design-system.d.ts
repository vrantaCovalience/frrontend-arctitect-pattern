declare module "sharedDesignSystem/components/ui" {
  import * as AvatarPrimitive from "@radix-ui/react-avatar";
  import * as DialogPrimitive from "@radix-ui/react-dialog";
  import * as LabelPrimitive from "@radix-ui/react-label";
  import * as SeparatorPrimitive from "@radix-ui/react-separator";
  import * as SwitchPrimitive from "@radix-ui/react-switch";
  import * as TabsPrimitive from "@radix-ui/react-tabs";
  import { type LucideProps } from "lucide-react";
  import * as React from "react";

  // Avatar Types
  export type AvatarProps = React.ComponentProps<typeof AvatarPrimitive.Root>;
  export type AvatarImageProps = React.ComponentProps<
    typeof AvatarPrimitive.Image
  >;
  export type AvatarFallbackProps = React.ComponentProps<
    typeof AvatarPrimitive.Fallback
  >;

  // Badge Types
  export interface BadgeProps extends React.ComponentProps<"span"> {
    variant?: "default" | "secondary" | "destructive" | "outline";
    asChild?: boolean;
  }

  // Button Types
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

  // Card Types
  export type CardProps = React.ComponentProps<"div">;
  export type CardHeaderProps = React.ComponentProps<"div">;
  export type CardTitleProps = React.ComponentProps<"div">;
  export type CardDescriptionProps = React.ComponentProps<"div">;
  export type CardContentProps = React.ComponentProps<"div">;
  export type CardFooterProps = React.ComponentProps<"div">;
  export type CardActionProps = React.ComponentProps<"div">;

  // Dialog Types
  export type DialogProps = React.ComponentProps<typeof DialogPrimitive.Root>;
  export type DialogTriggerProps = React.ComponentProps<
    typeof DialogPrimitive.Trigger
  >;
  export type DialogPortalProps = React.ComponentProps<
    typeof DialogPrimitive.Portal
  >;
  export type DialogCloseProps = React.ComponentProps<
    typeof DialogPrimitive.Close
  >;
  export type DialogOverlayProps = React.ComponentProps<
    typeof DialogPrimitive.Overlay
  >;
  export type DialogContentProps = React.ComponentProps<
    typeof DialogPrimitive.Content
  > & {
    showCloseButton?: boolean;
  };
  export type DialogHeaderProps = React.ComponentProps<"div">;
  export type DialogFooterProps = React.ComponentProps<"div">;
  export type DialogTitleProps = React.ComponentProps<
    typeof DialogPrimitive.Title
  >;
  export type DialogDescriptionProps = React.ComponentProps<
    typeof DialogPrimitive.Description
  >;

  // Input Types
  export type InputProps = React.ComponentProps<"input">;

  // Label Types
  export type LabelProps = React.ComponentProps<typeof LabelPrimitive.Root>;

  // Separator Types
  export type SeparatorProps = React.ComponentProps<
    typeof SeparatorPrimitive.Root
  >;

  // Spinner Types
  export interface SpinnerProps extends LucideProps {
    variant?:
      | "default"
      | "circle"
      | "pinwheel"
      | "circle-filled"
      | "ellipsis"
      | "ring"
      | "bars"
      | "infinite";
  }

  // Switch Types
  export type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root>;

  // Tabs Types
  export type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root>;
  export type TabsListProps = React.ComponentProps<typeof TabsPrimitive.List>;
  export type TabsTriggerProps = React.ComponentProps<
    typeof TabsPrimitive.Trigger
  >;
  export type TabsContentProps = React.ComponentProps<
    typeof TabsPrimitive.Content
  >;

  // Textarea Types
  export type TextareaProps = React.ComponentProps<"textarea">;

  // Avatar Components
  export const Avatar: React.ComponentType<AvatarProps>;
  export const AvatarImage: React.ComponentType<AvatarImageProps>;
  export const AvatarFallback: React.ComponentType<AvatarFallbackProps>;

  // Badge Components
  export const Badge: React.ComponentType<BadgeProps>;
  export const badgeVariants: (props?: {
    variant?: "default" | "secondary" | "destructive" | "outline";
    className?: string;
  }) => string;

  // Button Components
  export const Button: React.ComponentType<ButtonProps>;
  export const buttonVariants: (props?: {
    variant?:
      | "default"
      | "destructive"
      | "outline"
      | "secondary"
      | "ghost"
      | "link";
    size?: "default" | "sm" | "lg" | "icon";
    className?: string;
  }) => string;

  // Card Components
  export const Card: React.ComponentType<CardProps>;
  export const CardHeader: React.ComponentType<CardHeaderProps>;
  export const CardTitle: React.ComponentType<CardTitleProps>;
  export const CardDescription: React.ComponentType<CardDescriptionProps>;
  export const CardContent: React.ComponentType<CardContentProps>;
  export const CardFooter: React.ComponentType<CardFooterProps>;
  export const CardAction: React.ComponentType<CardActionProps>;

  // Dialog Components
  export const Dialog: React.ComponentType<DialogProps>;
  export const DialogTrigger: React.ComponentType<DialogTriggerProps>;
  export const DialogPortal: React.ComponentType<DialogPortalProps>;
  export const DialogClose: React.ComponentType<DialogCloseProps>;
  export const DialogOverlay: React.ComponentType<DialogOverlayProps>;
  export const DialogContent: React.ComponentType<DialogContentProps>;
  export const DialogHeader: React.ComponentType<DialogHeaderProps>;
  export const DialogFooter: React.ComponentType<DialogFooterProps>;
  export const DialogTitle: React.ComponentType<DialogTitleProps>;
  export const DialogDescription: React.ComponentType<DialogDescriptionProps>;

  // Input Components
  export const Input: React.ComponentType<InputProps>;

  // Label Components
  export const Label: React.ComponentType<LabelProps>;

  // Separator Components
  export const Separator: React.ComponentType<SeparatorProps>;

  // Spinner Components
  export const Spinner: React.ComponentType<SpinnerProps>;

  // Switch Components
  export const Switch: React.ComponentType<SwitchProps>;

  // Tabs Components
  export const Tabs: React.ComponentType<TabsProps>;
  export const TabsList: React.ComponentType<TabsListProps>;
  export const TabsTrigger: React.ComponentType<TabsTriggerProps>;
  export const TabsContent: React.ComponentType<TabsContentProps>;

  // Textarea Components
  export const Textarea: React.ComponentType<TextareaProps>;
}

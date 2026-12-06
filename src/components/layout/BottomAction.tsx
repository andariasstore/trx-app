import type { ReactNode } from "react";

type BottomActionProps = {
  children: ReactNode;
};

export default function BottomAction({ children }: BottomActionProps) {
  return <footer className="standalone-bottom-action">{children}</footer>;
}

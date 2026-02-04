import { MouseEventHandler, ReactNode } from "react";
import styles from "./Button.module.css";

interface Props {
  className?: string;
  id: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
}

export default function Button({ className = "", ...rest }: Props) {
  const classNames = `${styles.button} ${className}`;
  return <button className={classNames} {...rest} />;
}

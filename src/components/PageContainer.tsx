import type { ReactNode } from "react"

interface PageContainerProps {
  children: ReactNode;
}

export default function PageContainer({ children }: PageContainerProps) {
return <div className="max-w-4xl mx-auto p-4">{children}</div>;
}

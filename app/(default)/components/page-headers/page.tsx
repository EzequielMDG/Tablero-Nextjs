import PageHeader from "@/components/page-header/PageHeader";
import PageHeaderBg from "@/components/page-header/PageHeaderBg";
import PageHeaderDark from "@/components/page-header/PageHeaderDark";
import PageHeaderTiny from "@/components/page-header/PageHeaderTiny";

export default function PageHeaders() {
  return (
    <>
     <PageHeader
                    title="Default Page Header"
                    breadcrumbs={[
                        { label: "Home", href: "/" },
                        { label: "Components" },
                        { label: "Page Headers" },
                    ]}
                />
                <PageHeaderDark
                    title="Dark Page Header"
                    breadcrumbs={[
                        { label: "Home", href: "/" },
                        { label: "Components" },
                        { label: "Page Headers" },
                    ]}
                />
                 <PageHeaderBg
                    title="Background Page Header"
                    breadcrumbs={[
                        { label: "Home", href: "/" },
                        { label: "Components" },
                        { label: "Page Headers" },
                    ]}
                />
                  <PageHeaderTiny
                    title="Background Page Header"
                    breadcrumbs={[
                        { label: "Home", href: "/" },
                        { label: "Components" },
                        { label: "Page Headers" },
                    ]}
                />
    </>
  );
}
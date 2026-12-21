import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// Visible breadcrumb for the Answers section: Home > Answers > (this page).
// Styled to match the shared Breadcrumbs bar.
const AnswersBreadcrumb = ({ current }: { current?: string }) => (
  <div className="bg-primary border-b border-primary/40">
    <div className="container mx-auto px-4 py-3">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/" className="flex items-center gap-1 text-white hover:text-white/80">
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="text-white/60" />
          <BreadcrumbItem>
            {current ? (
              <BreadcrumbLink asChild>
                <Link to="/answers" className="text-white hover:text-white/80">Answers</Link>
              </BreadcrumbLink>
            ) : (
              <BreadcrumbPage className="text-white">Answers</BreadcrumbPage>
            )}
          </BreadcrumbItem>
          {current && (
            <>
              <BreadcrumbSeparator className="text-white/60" />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-white">{current}</BreadcrumbPage>
              </BreadcrumbItem>
            </>
          )}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  </div>
);

export default AnswersBreadcrumb;

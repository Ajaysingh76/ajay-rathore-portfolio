import Image from "next/image";
import type { Chapter } from "@/content/chapters";

type ProjectPreviewProps = {
  project: Chapter;
  variant?: number;
};

const IMAGE_DIMENSION = 1200;

export function ProjectPreview({ project, variant = 0 }: ProjectPreviewProps) {
  const firstImage = project.gallery[0];

  if (firstImage.kind === "image") {
    return (
      <span className="visual-device-frame">
        <span className="visual-device-screen">
          <Image
            src={firstImage.src}
            alt={firstImage.alt}
            width={IMAGE_DIMENSION}
            height={IMAGE_DIMENSION}
            loading="lazy"
            sizes="(max-width: 620px) 45vw, 240px"
            unoptimized={process.env.NODE_ENV !== "production"}
          />
        </span>
      </span>
    );
  }

  return (
    <div className={`project-ui-preview ${project.slug}`} aria-hidden="true">
      <span className="ui-preview-top"><i /> <i /> <i /></span>
      <span className="ui-preview-title">{getPreviewTitle(project, variant)}</span>
      {renderPreviewBody(project.slug)}
    </div>
  );
}

function getPreviewTitle(project: Chapter, variant: number) {
  if (project.slug === "sell-gaming-gear") {
    return variant === 1 ? "REVIEW LISTING" : "LISTING FORM";
  }

  if (project.slug === "tic-tac-toe") {
    return variant === 1 ? "PLAYER X WINS" : "YOUR TURN";
  }

  return variant === 1 ? "CART / 03" : "SHOP / CART";
}

function renderPreviewBody(slug: string) {
  if (slug === "sell-gaming-gear") {
    return <span className="ui-form-lines"><b /><b /><b /><em>Preview listing</em></span>;
  }

  if (slug === "tic-tac-toe") {
    return <span className="ui-board"><b /><b /><b /><b /><b /><b /><b /><b /><b /></span>;
  }

  return <span className="ui-product-stack"><b /><b /><b /></span>;
}

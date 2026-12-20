import { gridItems } from "@/data";
import TechStack from "@/components/TechStack";
import { BentoGrid, BentoGridItem } from "./ui/bento-grid";

function Grid() {
  return (
    <>
      <section id="about">
        <BentoGrid className="md:grid-cols-2 lg:grid-cols-3">
          {gridItems.map((item) => (
            <BentoGridItem
              id={item.id}
              key={item.id}
              title={item.title}
              description={item.description}
              className={item.className}
              img={item.img}
              imgClassName={item.imgClassName}
              titleClassName={item.titleClassName}
              spareImg={item.spareImg}
            />
          ))}
        </BentoGrid>
      </section>
      <TechStack />
    </>
  );
}

export default Grid
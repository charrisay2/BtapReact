import Heading from "./child-components/Heading.jsx";
import Section from "./child-components/Section.jsx";

export default function Page() {
  return (
    <Section>
      <Heading level={1}>Title</Heading>

      <Section>
        {[1, 2, 3].map((i) => (
          <Heading key={i} level={2}>Heading</Heading>
        ))}

        <Section>
          {[1, 2, 3].map((i) => (
            <Heading key={i} level={3}>Sub-heading</Heading>
          ))}

          <Section>
            {[1, 2, 3].map((i) => (
              <Heading key={i} level={4}>Sub-sub-heading</Heading>
            ))}
          </Section>
        </Section>
      </Section>
    </Section>
  );
}
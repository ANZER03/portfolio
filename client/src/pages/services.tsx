import { Code2, Database, BrainCircuit, ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: 'Data Engineering',
    description:
      'Designing robust ETL/ELT pipelines, data models, and cloud-ready workflows for analytics.',
    icon: Database,
  },
  {
    title: 'AI Solutions',
    description:
      'Building practical AI assistants and automations with LLM frameworks tailored to business needs.',
    icon: BrainCircuit,
  },
  {
    title: 'Web Development',
    description:
      'Developing performant, modern web applications with clean UX and maintainable architecture.',
    icon: Code2,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">New Section</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Services I Provide</h2>
          <p className="text-muted-foreground text-base md:text-lg">
            From data to deployment, I help turn ideas into reliable products and measurable outcomes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Let&apos;s build something
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;

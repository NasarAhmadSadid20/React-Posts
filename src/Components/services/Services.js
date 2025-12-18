import "./Service.css"
import ServicItem from "./ServiItem";

function Services() {

    let Services = [
        {
            ServiceIcon: 'bi bi-briefcase',
            ServicTitle: 'WEB DESIGN',
            ServicInfo: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.'
        },
        {
            ServiceIcon: 'bi bi-card-checklist',
            ServicTitle: 'WEB DEVELOPMENT',
            ServicInfo: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.'
        },
        {
            ServiceIcon: 'bi bi-bar-chart',
            ServicTitle: 'PHOTOGRAPHY',
            ServicInfo: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.'
        },
        {
            ServiceIcon: 'bi bi-bezier',
            ServicTitle: 'RESPONSIVE DESIGN',
            ServicInfo: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.'
        },
        {
            ServiceIcon: 'bi bi-brightness-high',
            ServicTitle: 'GRAPHIC DESIGN',
            ServicInfo: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.'
        },
        {
            ServiceIcon: 'bi bi-calendar2-event',
            ServicTitle: 'MARKITIGN SERVICES',
            ServicInfo: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.'
        },

    ]

    return (
        <section id="services">
            <div className="container">
                <div className="section-info">
                    <h2 className="section-title">SERVICES</h2>
                    <p className="section-desc">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    </p>
                </div>
                <div className="row">
                    <ServicItem  {...Services[0]} />
                    <ServicItem  {...Services[1]} />
                    <ServicItem  {...Services[2]} />
                    <ServicItem  {...Services[3]} />
                    <ServicItem  {...Services[4]} />
                    <ServicItem  {...Services[5]} />

                </div>
            </div>
        </section>
    )
}


export default Services;
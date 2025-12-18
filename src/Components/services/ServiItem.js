function ServicItem(props){


return(
      <div className="col-4">
            <div className="service-box">
              <div className="service-icon">
                <i className={props.ServiceIcon}></i>
              </div>
              <div className="service-content">
                <h3 className="service-title">{props.ServicTitle}</h3>
                <p className="service-info">
                 {props.ServicInfo}
                </p>
              </div>
            </div>
          </div>
)
}

export default ServicItem
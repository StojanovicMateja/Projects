function ServiceCard({name, description, price, duration}) {
    return(
        <article className="service-card">
      <h3>{name}</h3>
      <p>{description}</p>
      <span>{price} RSD · {duration} min</span>
    </article>
  );
}

export default ServiceCard;
    
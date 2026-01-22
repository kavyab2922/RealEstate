export default function PropertyCard({ property }) {
  return (
    <div className="card">
      <img src={property.image} />
      <div className="info">
        <h3>{property.title}</h3>
        <p>{property.location}, {property.city}</p>
        <p className="price">₹ {property.price.toLocaleString()}</p>
        <p>{property.bhk} BHK • {property.area} sqft</p>
      </div>
    </div>
  );
}
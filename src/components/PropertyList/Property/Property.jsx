import "./Property.css";
import PropertyImage from "./PropertyImage/PropertyImage";
import PropertyTypeLabel from "./PropertyImage/PropertyTypeLabel/PropertyTypeLabel";
import propertyTypeLabel from "./PropertyImage/PropertyTypeLabel/PropertyTypeLabel";

const Property = ({
  image,
  bedrooms,
  bathrooms,
  address,
  rent,
  surface,
  available,
  data,
  type,
}) => {
  return (
    <div 
      className="property-card" 
      style={{ opacity: !available ? "0.5" : "1" }}
    >
      <PropertyImage image={image}>
        <PropertyTypeLabel type={type} />
      </PropertyImage>
      <div>Property Attributes.</div>
    </div>
  );
};

export default Property;
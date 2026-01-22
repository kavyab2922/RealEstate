import { commercialData } from "../data/commercialData";
import PropertyCard from "../components/property/PropertyCard";

export default function Commercial() {
  return <div className="grid">{commercialData.map(p=><PropertyCard key={p.id} property={p} />)}</div>;
}
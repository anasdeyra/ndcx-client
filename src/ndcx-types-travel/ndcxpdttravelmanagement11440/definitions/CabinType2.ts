import { OriginDestinationReferences } from "./OriginDestinationReferences";

/** CabinType */
export interface CabinType2 {
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    Code?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Definition?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    TableName?: string;
    /** xsd:anyURI */
    Link?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
    /** OriginDestinationReferences[] */
    OriginDestinationReferences?: Array<OriginDestinationReferences>;
}

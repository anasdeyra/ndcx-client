import { Desc } from "./Desc";
import { CabinType1 } from "./CabinType1";

/**
 * PriceClass
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PriceClass {
    /** ID_Type|xsd:token */
    PriceClassID?: string;
    /** CodeType|xs:token */
    Code?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** CodeType|xs:token */
    FareBasisCode?: string;
    /** TextType|xs:string */
    FareBasisAppText?: string;
    /** TextType|xs:string */
    DisplayOrderText?: string;
    /** Desc[] */
    Desc?: Array<Desc>;
    /** CabinType[] */
    CabinType?: Array<CabinType1>;
}

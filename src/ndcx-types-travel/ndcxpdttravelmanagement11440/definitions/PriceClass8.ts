import { Desc9 } from "./Desc9";
import { CabinType12 } from "./CabinType12";

/**
 * PriceClass
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface PriceClass8 {
    /** ID_Type|xs:token */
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
    Desc?: Array<Desc9>;
    /** CabinType[] */
    CabinType?: Array<CabinType12>;
}

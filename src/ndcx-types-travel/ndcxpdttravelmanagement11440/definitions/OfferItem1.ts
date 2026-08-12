import { Commission } from "./Commission";
import { SaleDetail } from "./SaleDetail";
import { Service2 } from "./Service2";
import { TotalPrice } from "./TotalPrice";

/**
 * OfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface OfferItem1 {
    /** ID_Type|xs:token */
    OfferItemID?: string;
    /** Commission[] */
    Commission?: Array<Commission>;
    /** IndType|xs:boolean */
    MandatoryInd?: boolean;
    /** IndType|xs:boolean */
    ModificationProhibitedInd?: boolean;
    /** FareDetailType */
    FareDetail?: Array<string>;
    /** SaleDetail[] */
    SaleDetail?: Array<SaleDetail>;
    /** Service[] */
    Service?: Array<Service2>;
    /** Price */
    Price?: TotalPrice;
    /** SalePrice */
    SalePrice?: TotalPrice;
}

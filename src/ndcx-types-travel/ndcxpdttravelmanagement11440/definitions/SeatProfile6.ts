import { Desc9 } from "./Desc9";
import { DiscountContext5 } from "./DiscountContext5";

/**
 * SeatProfile
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface SeatProfile6 {
    /** ID_Type|xs:token */
    SeatProfileID?: string;
    /** CodeType|xs:token */
    CharacteristicCode?: Array<string>;
    /** xs:decimal */
    SeatWidthMeasure?: number;
    /** xs:decimal */
    SeatPitchMeasure?: number;
    /** TextType|xs:string */
    DescText?: Array<string>;
    /** MarketingInformation[] */
    MarketingInformation?: Array<Desc9>;
    /** SeatKeywords[] */
    SeatKeywords?: Array<DiscountContext5>;
}

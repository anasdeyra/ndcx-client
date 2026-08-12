import { AlternateOffer } from "./AlternateOffer";

/** AlternateOffers */
export interface AlternateOffers {
    /** xs:long */
    TotalOfferQuantity?: number;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    Owner?: string;
    /** AlternateOffer[] */
    AlternateOffer?: Array<AlternateOffer>;
}

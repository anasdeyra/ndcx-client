import { AmentityContentSourceDetails } from "./AmentityContentSourceDetails";
import { AmenityDetails } from "./AmenityDetails";

/**
 * amenities
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface Amenities {
    /** amentityContentSourceDetails */
    amentityContentSourceDetails?: AmentityContentSourceDetails;
    /** amenityDetails[] */
    amenityDetails?: Array<AmenityDetails>;
}

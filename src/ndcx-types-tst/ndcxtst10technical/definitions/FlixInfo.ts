import { FlixAndSourceTypes } from "./FlixAndSourceTypes";
import { FlixComment } from "./FlixComment";
import { AirportGroup } from "./AirportGroup";

/**
 * flixInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FlixInfo {
    /** flixAndSourceTypes */
    flixAndSourceTypes?: FlixAndSourceTypes;
    /** flixComment */
    flixComment?: FlixComment;
    /** airportGroup */
    airportGroup?: AirportGroup;
}

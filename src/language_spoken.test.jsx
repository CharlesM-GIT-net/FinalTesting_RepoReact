import { it, expect, describe } from 'vitest'
import * as languageSpoken from './language_spoken.jsx';

describe('languageSpoken', () => {
    it("converts array of country data objects to array of countries", () =>{
        const countriesAllData = [
            {name: "Argentina", capital: "Buenos Aires"},
            {name: "Belize", capital: "Belmopan"},
            {name: "Bolivia", capital: "Sucre"}
        ];

        const actualValue = languageSpoken.countryExtractor(countriesAllData);

        expect(actualValue[0]).toEqual("Argentina");

        expect(actualValue[1]).toContain("Belize");

        expect(actualValue[2] === "Bolivia").toBe(true);

        expect(actualValue[3]).toBeUndefined();
    });

    it("fetches list of countries for a language and uses callback", async () =>{

        const mockCallback = jest.fn();
        await languageSpoken.countryListLookup("spanish", mockCallback);

        expect(mockCallback).toHaveBeenCalled();

        const firstCallArg = mockCallback.mock.calls[0][0];
        expect(Array.isArray(firstCallArg)).toBe(true);
    })
})
import {describe, it, expect} from "vitest";
import {add} from "./calculation";

describe("add function", ()=>{
    it("Should return sum of two numbers", ()=>{
        expect(add(2,3)).toBe(5);
    })
})
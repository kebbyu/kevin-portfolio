import { expect, test } from '@jest/globals'
import AboutMe from "../src/components/AboutMe/AboutMe"
import { render, fireEvent, screen, findByTestId } from '@testing-library/react'
import * as React from 'react'
import { aboutMe } from "../src/utils/consts";

test('Clicking on Resume should open new tab to view resume', () => {
    const { getByTestId } = render(<AboutMe aboutMe={aboutMe} />);
    const resumeButton = getByTestId("resume-button");
    fireEvent.click(resumeButton);
})
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Pollinations.ai - Free image generation API, no key required
// API: https://image.pollinations.ai/prompt/{prompt}

export async function generateImageWithPollinations(
  prompt: string,
  width: number = 1024,
  height: number = 1024
): Promise<string | null> {
  try {
    const encodedPrompt = encodeURIComponent(prompt);
    const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&nologo=true`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Pollinations API error: ${response.status}`);
    }
    
    const blob = await response.blob();
    
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64data = (reader.result as string).split(',')[1];
        resolve(base64data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error("Pollinations image generation failed:", error);
    throw error;
  }
}

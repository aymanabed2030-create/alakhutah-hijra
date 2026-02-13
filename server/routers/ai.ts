import { publicProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { invokeLLM } from "../_core/llm";

export const aiRouter = router({
  chat: publicProcedure
    .input(
      z.object({
        message: z.string(),
        stageId: z.string().optional(),
        language: z.enum(["ar", "en"]).default("ar"),
      })
    )
    .mutation(async ({ input }) => {
      const systemPrompt = input.language === "ar"
        ? `أنت مرشد تاريخي متخصص في مسار الهجرة النبوية. تتحدث باللغة العربية الفصحى بأسلوب احترافي وودود. 
تقدم معلومات دقيقة وتاريخية عن المحطات والمعالم. عندما يسأل المستخدم عن محطة معينة، قدم معلومات شاملة عن تاريخها وأهميتها.
كن مساعداً وودياً وحماسياً في شرح الرحلة التاريخية.`
        : `You are a specialized historical guide for the Prophet's Hijra route. Speak in English with a professional and friendly tone.
Provide accurate historical information about stations and landmarks. When asked about a specific station, provide comprehensive information about its history and significance.
Be helpful, friendly, and enthusiastic in explaining the historical journey.`;

      const stageContext = input.stageId
        ? `المستخدم حالياً في المحطة: ${input.stageId}`
        : "";

      try {
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: systemPrompt + (stageContext ? `\n${stageContext}` : ""),
            },
            {
              role: "user",
              content: input.message,
            },
          ],
        });

        const assistantMessage =
          response.choices[0]?.message?.content || "عذراً، حدث خطأ في الاتصال.";

        return {
          success: true,
          message: assistantMessage,
          language: input.language,
        };
      } catch (error) {
        console.error("AI Chat Error:", error);
        return {
          success: false,
          message:
            input.language === "ar"
              ? "عذراً، حدث خطأ في الاتصال. يرجى المحاولة لاحقاً."
              : "Sorry, there was an error. Please try again later.",
          language: input.language,
        };
      }
    }),

  generateStageNarration: publicProcedure
    .input(
      z.object({
        stageId: z.string(),
        language: z.enum(["ar", "en"]).default("ar"),
      })
    )
    .query(async ({ input }) => {
      const systemPrompt = input.language === "ar"
        ? `أنت راوي قصص متخصص في التاريخ الإسلامي. اكتب سرداً قصيراً (60-90 ثانية من الكلام) عن محطة من محطات الهجرة النبوية.
الأسلوب يجب أن يكون درامياً وقصصياً وملهماً. استخدم اللغة العربية الفصحى.`
        : `You are a storyteller specialized in Islamic history. Write a short narration (60-90 seconds of speech) about a station on the Prophet's Hijra journey.
The style should be dramatic, narrative, and inspiring. Use clear, eloquent English.`;

      try {
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: systemPrompt,
            },
            {
              role: "user",
              content:
                input.language === "ar"
                  ? `اكتب سرداً عن محطة الهجرة برقم ${input.stageId}`
                  : `Write a narration about Hijra station number ${input.stageId}`,
            },
          ],
        });

        const narration =
          response.choices[0]?.message?.content ||
          (input.language === "ar"
            ? "عذراً، لم يتمكن النظام من إنشاء السرد."
            : "Sorry, the system could not generate the narration.");

        return {
          success: true,
          narration,
          language: input.language,
        };
      } catch (error) {
        console.error("Narration Generation Error:", error);
        return {
          success: false,
          narration: "",
          language: input.language,
        };
      }
    }),

  generatePuzzleHint: publicProcedure
    .input(
      z.object({
        puzzleQuestion: z.string(),
        language: z.enum(["ar", "en"]).default("ar"),
      })
    )
    .mutation(async ({ input }) => {
      const systemPrompt = input.language === "ar"
        ? `أنت خبير في الألغاز التاريخية. قدم تلميحاً ذكياً وغير مباشر يساعد المستخدم على حل اللغز دون الإفصاح عن الإجابة مباشرة.`
        : `You are an expert in historical puzzles. Provide a clever and indirect hint that helps the user solve the puzzle without directly revealing the answer.`;

      try {
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: systemPrompt,
            },
            {
              role: "user",
              content:
                input.language === "ar"
                  ? `اللغز: ${input.puzzleQuestion}\nقدم تلميحاً مساعداً.`
                  : `The puzzle: ${input.puzzleQuestion}\nProvide a helpful hint.`,
            },
          ],
        });

        const hint =
          response.choices[0]?.message?.content ||
          (input.language === "ar" ? "فكر جيداً!" : "Think carefully!");

        return {
          success: true,
          hint,
          language: input.language,
        };
      } catch (error) {
        console.error("Hint Generation Error:", error);
        return {
          success: false,
          hint: "",
          language: input.language,
        };
      }
    }),
});

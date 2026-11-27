"use client";

import {Textarea} from "@/components/ui/textarea";
import {useState} from "react";
import {Button} from "@/components/ui/button";
import {playVoice} from "@/lib/client/voiceLib";

export default function VoicePage() {
    const [text, setText] = useState<string>()
    return (
        <div>
            <Textarea
                value={text}
                onChange={(e)=>setText(e.target.value)}
            >

            </Textarea>

            <Button
                disabled={!text}
                onClick={e=>playVoice(text!)}
            >
                Reproducir
            </Button>
        </div>
    )
}



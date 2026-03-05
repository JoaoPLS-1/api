import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import * as z from 'zod'
export function App() {
    const [forms, setForms] = useState<TypeForm[]>([])
    const regrasFormulario = z.object({
        cpf: z.string().length(11, 'Campo Obrigatório.'),
        nomeCompleto: z.string().min(3, 'Campo obrigatório.'),
        cep: z.string().min(8, 'Campo obrigátorio.'),
        rua: z.string().min(3, 'Campo obrigatório.'),
        numero: z.string().min(1, 'Campo obrigatório.'),
        complemento: z.string(),
        bairro: z.string().min(3, 'Campo obrigatório.'),
        cidade: z.string().min(3, 'Campo obrigatório.'),
        estado: z.string().min(2, 'Campo obrigatório.')

    })

    type TypeForm = z.infer<typeof regrasFormulario>
    const formulario = useForm<TypeForm>({
        resolver: zodResolver(regrasFormulario)
    })
    function enviaFormulario(camposFormulario: TypeForm) {
        setForms(oldState => [...oldState, camposFormulario])
        
        formulario.reset()
    }


    async function buscaCep(){
        const formCep = formulario.watch('cep')
        if(formCep.length !== 8)return;
        const response = await fetch (`https://viacep.com.br/ws/${formCep}/json`)
        const dadosResonse = await response.json()
        console.log("CEP",dadosResonse)
    
    }

    return (
        <>
            <div className="w-full min-h-screen flex flex-col items-center justify-center bg-zinc-50 my-10">
                <div className="border border-zinc-300 bg-white p-12 mb-6 rounded-md w-[520px] box-border">
                    <form onSubmit={formulario.handleSubmit(enviaFormulario)} noValidate className="w-full max-w-4xl mx-auto">
                        <div className="flex flex-col gap-1 w-full ">
                            <div  className="flex flex-col gap-1">
                                <label>CPF</label>
                                <input className="border border-zinc-300 px-2 py-1 text-zinc-900" type="text" {...formulario.register('cpf')} /> {formulario.formState.errors.cpf && <p className="text-red-500 text-xs mt-2">{formulario.formState.errors.cpf.message}</p>}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label>Nome Completo</label>
                                <input className="border border-zinc-300 px-2 py-1 text-zinc-900" type="text" {...formulario.register('nomeCompleto')}  /> {formulario.formState.errors.nomeCompleto && <p className="text-red-500 text-xs mt-2">{formulario.formState.errors.nomeCompleto.message}</p>}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label>CEP</label>
                                <input className="border border-zinc-300 px-2 py-1 text-zinc-900" type="text" {...formulario.register('cep')} onBlur={() => buscaCep()}/> {formulario.formState.errors.cep && <p className="text-red-500 text-xs mt-2">{formulario.formState.errors.cep.message}</p>}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label>Rua</label>
                                <input className="border border-zinc-300 px-2 py-1 text-zinc-900" type="text" {...formulario.register('rua')} /> {formulario.formState.errors.rua && <p className="text-red-500 text-xs mt-2">{formulario.formState.errors.rua.message}</p>}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label>Número</label>
                                <input className="border border-zinc-300 px-2 py-1 text-zinc-900" type="text" {...formulario.register('numero')} /> {formulario.formState.errors.numero && <p className="text-red-500 text-xs mt-2">{formulario.formState.errors.numero.message}</p>}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label>Complemento</label>
                                <input className="border border-zinc-300 px-2 py-1 text-zinc-900" type="text" {...formulario.register('complemento')} /> {formulario.formState.errors.complemento && <p className="text-red-500 text-xs mt-2">{formulario.formState.errors.complemento.message}</p>}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label>Bairro</label>
                                <input className="border border-zinc-300 px-2 py-1 text-zinc-900" type="text" {...formulario.register('bairro')} /> {formulario.formState.errors.bairro && <p className="text-red-500 text-xs mt-2">{formulario.formState.errors.bairro.message}</p>}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label>Cidade</label>
                                <input className="border border-zinc-300 px-2 py-1 text-zinc-900" type="text" {...formulario.register('cidade')} /> {formulario.formState.errors.cidade && <p className="text-red-500 text-xs mt-2">{formulario.formState.errors.cidade.message}</p>}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label>Estado</label>
                                <input className="border border-zinc-300 px-2 py-1 text-zinc-900" type="text" {...formulario.register('estado')} /> {formulario.formState.errors.estado && <p className="text-red-500 text-xs mt-2">{formulario.formState.errors.estado.message}</p>}
                            </div>
                        </div>

                        <div className="flex justify-end gap-5">
                            <button className="border border-zinc-400 px-4 py-1 bg-zinc-800 text-white cursor-pointer mt-4" type="reset">Resetar</button>
                            <button className="border border-zinc-400 px-4 py-1 bg-zinc-800 text-white cursor-pointer mt-4" type="submit">Cadastrar</button>
                        </div>
                        


                    </form>
                    
                </div>


            </div>
        </>
    )
}
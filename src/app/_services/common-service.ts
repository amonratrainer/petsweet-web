import { Service, signal } from '@angular/core';

export type DialogTypes = 'info' | 'warning' | 'error' | 'success';
export type DialogResult = 'ok' | 'cancel';

@Service()
export class CommonService {


    private readonly _waitPanelVisible = signal<boolean>(false);

    get isWaitPanelVisible(): boolean {
        return this._waitPanelVisible();
    }

    showWaitPanel() {
        this._waitPanelVisible.set(true);
    }

    hideWaitPanel() {
        this._waitPanelVisible.set(false);
    }


    async showDialog(title: string, message: string, type: DialogTypes = 'info', showCancelButton: boolean = false): Promise<DialogResult> {

        return new Promise<DialogResult>((resolve, reject) => {

            let dialogResult : DialogResult = 'cancel';

            const dialogElement = document.createElement('DIALOG') as HTMLDialogElement;
            dialogElement.classList.add('modal')
            dialogElement.setAttribute('id', 'dialogModal');
            dialogElement.onclose = (e: any) => {
                resolve(dialogResult);
            }
            const modalBox = document.createElement('DIV');
            modalBox.classList.add('modal-box');

            const icon = document.createElement('I');
            icon.classList.add('fa', 'text-4xl', 'my-4');
            switch (type) {
                case 'error':
                    icon.classList.add('fa-circle-xmark', 'text-error');
                    break;

                case 'success':
                    icon.classList.add('fa-circle-check', 'text-success');
                    break;

                case 'warning':
                    icon.classList.add('fa-circle-exclamation', 'text-warning');
                    break;

                default:
                    icon.classList.add('fa-circle-info', 'text-info');
                    break;

            }

            const heading = document.createElement('H3');
            heading.classList.add('text-lg', 'font-bold');
            heading.innerText = title;

            const paragraph = document.createElement('P');
            paragraph.classList.add('py-4');
            paragraph.innerText = message;

            const actions = document.createElement('DIV');
            actions.classList.add('flex', 'items-center', 'justify-end', 'gap-4');

            const cancelButton = document.createElement('BUTTON');
            cancelButton.classList.add('btn', 'btn-ghost');
            cancelButton.innerText = 'İPTAL'
            cancelButton.onclick = (e:any) => {
                dialogResult = 'cancel';
                dialogElement.close();
            }

            const okButton = document.createElement('BUTTON') as HTMLButtonElement;
            okButton.classList.add('btn', 'btn-primary');
            okButton.innerText = 'TAMAM'
            okButton.onclick = (e:any) => {
                dialogResult = 'ok';
                dialogElement.close();
            }
            if (showCancelButton)
                actions.append(cancelButton);
            actions.append(okButton);

            const backdropForm = document.createElement('FORM');
            backdropForm.setAttribute('method', 'dialog');
            backdropForm.classList.add('modal-backdrop');

            const formButton = document.createElement('BUTTON');

            backdropForm.append(formButton);

            modalBox.append(icon);
            modalBox.append(heading);
            modalBox.append(paragraph);
            modalBox.append(actions);

            dialogElement.append(modalBox);
            dialogElement.append(backdropForm);

            document.body.append(dialogElement);

            dialogElement.showModal();
        })
    }

}

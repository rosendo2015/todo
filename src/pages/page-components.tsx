import Badge from "../components/badge";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import Container from "../components/container";
import Icon from "../components/icon";
import InputCheckbox from "../components/input-checkbox";
import InputText from "../components/input-text";
import Skeleton from "../components/skeleton";
import Text from "../components/text";
import CheckRegular from "../assets/icons/Check-Regular.svg?react"
import CheckCircleFill from "../assets/icons/CheckCircle-Fill.svg?react"
import ClipboardText from "../assets/icons/ClipboardText.svg?react"
import SpinnerIcon from "../assets/icons/spinner.svg?react"
import XRegular from "../assets/icons/X-Regular.svg?react"
import TrashIcon from "../assets/icons/Trash-Regular.svg?react"
import PlusIcon from "../assets/icons/Plus-Regular.svg?react"

export default function PageComponents() {
    return (
        <Container>

            <div className="grid gap-10">
                <div className="flex flex-col">
                    <Text variant="body-sm-bold" className="text-pink-base">
                        Hello, World!
                    </Text>
                    <Text variant="body-md" className="text-green-base">
                        Hello, World!
                    </Text>
                    <Text variant="body-md-bold" className="text-gray-300">
                        Hello, World!
                    </Text>
                    <Text>Levar o dog para passear.</Text>
                </div>
                <div>
                    <div className="flex gap-1">
                        <Icon svg={TrashIcon} className="fill-pink-base" />
                        <Icon svg={CheckRegular} className="fill-gray-base" />
                        <Icon svg={CheckCircleFill} className="fill-green-base" />
                        <Icon svg={ClipboardText} className="fill-pink-base" />
                        <Icon svg={SpinnerIcon} animate />
                        <Icon svg={XRegular} />
                    </div>
                </div>
                <div className="flex gap-1">
                    <Badge variant="secondary">5</Badge>
                    <Badge variant="primary">2 de 5</Badge>
                    <Badge loading>5</Badge>
                </div>
                <div>
                    <Button icon={PlusIcon} onClick={() => { }}> New Task </Button>
                    <Button icon={CheckRegular} border="border" handling disabled onClick={() => { }}> New Task </Button>
                </div>
                <div className="flex gap-2">
                    <ButtonIcon icon={TrashIcon} variant="primary" size="sm" />
                    <ButtonIcon icon={TrashIcon} variant="secondary" size="sm" />
                    <ButtonIcon icon={TrashIcon} disabled />
                    <ButtonIcon icon={CheckRegular} variant="secondary" />
                    <ButtonIcon icon={ClipboardText} variant="tertiary" />
                    <ButtonIcon icon={SpinnerIcon} variant="primary" />
                    <ButtonIcon icon={TrashIcon} loading />
                    <ButtonIcon icon={TrashIcon} handling />
                </div>
                <div>
                    <InputText />

                </div>
                <div>
                    <InputCheckbox loading={false} />
                    <InputCheckbox loading={false} size="md" />
                    <InputCheckbox loading size="md" />
                </div>
                <div>
                    <Card size={"md"}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laborum atque quibusdam nesciunt minima aut odit pariatur, sunt odio corporis architecto, in quo quidem dicta ducimus fugit sint ex veniam officia.</Card>
                </div>
                <div className="space-y-2">
                    <Skeleton className="h-6" />
                    <Skeleton className="h-6" />
                    <Skeleton className="w-96 h-6" />
                </div>
            </div>
        </Container>
    );
}